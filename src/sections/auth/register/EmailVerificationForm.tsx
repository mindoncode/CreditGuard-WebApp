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

function EmailVerificationForm({
  goBackCallback,
}: {
  goBackCallback: () => void;
}) {
  const {
    isAuthenticated,
    userData,
    sendEmailVerificationCode,
    confirmEmailVerificationCode,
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
      await confirmEmailVerificationCode(data.verificationCode);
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
      await sendEmailVerificationCode();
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
    <Box className=' lg:!max-w-[500px]'>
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
              <Text title='Verify your email' kind='title' />
              <Box className='flex flex-col'>
                <Typography className=' !text-gray-500 !text-lg break-all flex items-center'>
                  We sent a verification code to
                  <SubText
                    title={userData?.email}
                    kind='comment'
                    classes='!text-green-500  !font-semibold !mr-0 !ml-1 !hidden lg:!flex '
                  />
                  .
                </Typography>
                <SubText
                  title={userData?.email}
                  kind='comment'
                  classes='!text-green-500  !font-semibold !mr-0 !mx-0 !flex lg:!hidden '
                />
                <Text
                  title='Check your inbox for next steps.'
                  classes='!text-gray-500 !text-lg !font-normal'
                />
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
                <Text
                  title='Next'
                  kind='comment'
                  classes={` ${changeValues.verificationCode.length !== 6 ? '!text-gray-500' : '!text-white'} `}
                />
              </LoadingButton>
            </Box>
          </Box>
          {!(isAuthenticated && !userData?.isEmailVerified) ? (
            <Box className='flex justify-center'>
              <LoadingButton
                size='large'
                className='!w-fit hover:!bg-transparent !py-0 !h-fit !mt-4'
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
          ) : (
            <Box />
          )}
        </Box>
      </FormProvider>
    </Box>
  );
}

export default EmailVerificationForm;
