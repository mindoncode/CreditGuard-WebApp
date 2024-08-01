import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import { FormOtpField, FormProvider } from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import SubText from '../../../components/SubText';
import useAuth from '../../../hooks/useAuth';
import { ICONS } from '../../../utils';

function PhoneNumberVerificationForm({
  goBackCallback,
}: {
  goBackCallback: () => void;
}) {
  const {
    userData,
    sendPhoneNumberVerificationCode,
    confirmPhoneNumberVerificationCode,
  } = useAuth();

  const [isSendingVerification, setSendingVerification] = React.useState(false);

  const IdentityInformationSchema = Yup.object().shape({
    verificationCode: Yup.string().label('Verification Code').required(),
  });

  const [changeValues, setChangeValues] = useState({
    verificationCode: '',
  });

  const defaultValues = {
    verificationCode: '',
  };

  const methods = useForm({
    resolver: yupResolver(IdentityInformationSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      await confirmPhoneNumberVerificationCode(data.verificationCode);
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'CodeMismatchException') {
        customErrorMessage = 'Invalid verification code 👀';
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
    }
  };

  const sendVerificationCode = async () => {
    try {
      setSendingVerification(true);
      await sendPhoneNumberVerificationCode();
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'LimitExceededException') {
        customErrorMessage = 'Attempt limit exceeded 👀';
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
    }
    setSendingVerification(false);
  };

  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  return (
    <Box className=' lg:!max-w-[424px]'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Box className='flex flex-col'>
          <Box className='flex flex-col gap-[56px]'>
            <Box className='flex flex-col gap-1'>
              <Box
                className='flex flex-row gap-2 h-6 w-[130px] rounded-3xl cursor-pointer items-center'
                onClick={() => goBackCallback()}
              >
                <Image source={ICONS.leftArrowSmallIcon} classes='w-6 h-6' />
                <Text
                  title='Go back'
                  kind='content'
                  classes='!text-gray-500 '
                />
              </Box>
              <Text title='Confirm your phone' kind='title' />

              <Box className='flex flex-col'>
                <Typography className=' !text-gray-500 !text-lg break-all'>
                  Code sent to
                  <SubText
                    title={`${userData?.phoneNumber ?? '+1 628-267-9041'}`}
                    kind='caption'
                    classes='!text-green-500  !font-semibold !mr-0 !ml-1'
                  />
                </Typography>
              </Box>
            </Box>
            <Box className='flex flex-col gap-6'>
              <FormOtpField
                name='verificationCode'
                color='secondary'
                length={6}
              />
              <LoadingButton
                fullWidth
                size='large'
                type='submit'
                variant='contained'
                disabled={changeValues.verificationCode.length !== 6}
                className={`!h-[56px] ${changeValues.verificationCode.length !== 6 && '!bg-gray-200'}`}
                loading={isSubmitting}
              >
                Next
              </LoadingButton>
            </Box>
          </Box>
          <Box className='flex justify-center !mt-1'>
            <LoadingButton
              size='large'
              className='!w-fit hover:!bg-transparent'
              loading={isSendingVerification}
              onClick={sendVerificationCode}
            >
              <Text
                title='Send code again'
                kind='comment'
                classes='underline underline-offset-2 !text-black !normal-case'
              />
            </LoadingButton>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}

export default PhoneNumberVerificationForm;
