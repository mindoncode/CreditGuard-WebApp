import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { IconButton, Image, Text } from '../../../components';
import { FormProvider, FormTextField } from '../../../components/form';
import useAuth from '../../../hooks/useAuth';
import useIsMounted from '../../../hooks/useIsMounted';
import { ICONS } from '../../../utils';

export default function ForgetPasswordForm() {
  const { forgetPassword } = useAuth();

  const isMountedRef = useIsMounted();
  const [visible, setVisible] = useState(false);

  const ForgetPasswordSchema = Yup.object().shape({
    email: Yup.string()
      .email('Email must be a valid email address')
      .required('Email is required'),
  });

  const [changeValues, setChangeValues] = useState({
    email: '',
  });

  const defaultValues = {
    email: '',
  };

  const methods = useForm({
    resolver: yupResolver(ForgetPasswordSchema),
    defaultValues,
  });

  const {
    reset,
    setError,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data: any) => {
    setVisible(true);
    try {
      await forgetPassword(data.email);
    } catch (error) {
      reset();
      if (isMountedRef.current) {
        setError('afterSubmit', error);
      }
    }
  };

  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        {/* {!!errors.afterSubmit && (
          <Alert severity='error'>{errors.afterSubmit.message}</Alert>
        )} */}
        <Box className='flex flex-col gap-2'>
          <Text title='E-mail' kind='content' classes='!font-semibold' />
          <Box className='flex w-full relative'>
            <FormTextField
              name='email'
              label='Email'
              placeholder='Please enter your email'
            />
            {!errors.email && changeValues.email && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-4 top-3.5'
              />
            )}
          </Box>
        </Box>
      </Stack>

      {!visible ? (
        <LoadingButton
          fullWidth
          size='large'
          type='submit'
          className='!h-[56px]  !mt-[38px] !normal-case'
          variant='contained'
          loading={isSubmitting}
          // onClick={() => setVisible(true)}
        >
          <Text title='Email me a reset link' kind='comment' />
        </LoadingButton>
      ) : (
        <Box className='flex flex-row p-8 !bg-white rounded-3xl !mt-[38px]'>
          <Text
            title='We have sent password reset instructions to the email if an associated account exists.'
            classes='!text-[18px] !text-green-500 flex flex-1'
          />
          <IconButton
            icon={ICONS.closeButton}
            iconClasses='w-8 h-8'
            classes='!items-start'
            onAction={() => setVisible(false)}
          />
        </Box>
      )}
    </FormProvider>
  );
}
