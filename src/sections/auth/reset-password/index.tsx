import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Alert,
  Box,
  FormHelperText,
  IconButton,
  InputAdornment,
  Stack,
  Typography,
} from '@mui/material';
import { MuiOtpInput } from 'mui-one-time-password-input';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { FormProvider, FormTextField } from '../../../components/form';
import Iconify from '../../../components/Iconify';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import useIsMounted from '../../../hooks/useIsMounted';
import { type Any } from '../../../types';

export default function Index() {
  const { confirmPasswordReset, nextStep } = useAuth();

  const isMountedRef = useIsMounted();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const ResetPasswordSchema = Yup.object().shape({
    verificationCode: Yup.string()
      .required('Verification code is required')
      .min(6, 'Verification code must be 6 digits'),
    password: Yup.string().required('Password is required'),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref('password'), null],
      'Passwords must match',
    ),
  });

  const defaultValues = {
    verificationCode: '',
    password: '',
    confirmPassword: '',
  };

  const methods = useForm({
    resolver: yupResolver(ResetPasswordSchema),
    defaultValues,
  });

  const {
    control,
    reset,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      await confirmPasswordReset(data.verificationCode, data.password);
      toast.success('Password reset complete');
    } catch (error) {
      toast.error('Something went wrong');
      reset();
      if (isMountedRef.current) {
        setError('afterSubmit', error);
      }
    }
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        {!!errors.afterSubmit && (
          <Alert severity='error'>{errors.afterSubmit.message}</Alert>
        )}
        <Typography variant='body1' sx={{ mt: 1, mb: 6 }}>
          We sent a verification code to email :{' '}
          {nextStep?.data.deliveryDetails.destination}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            mt: '10% !important',
          }}
        >
          <Controller
            name='verificationCode'
            control={control}
            rules={{ validate: (value: string) => value.length === 6 }}
            render={({ field, fieldState: { error } }: Any) => (
              <Box sx={{ mt: 3 }}>
                <Typography variant='body1' sx={{ my: 1 }}>
                  Enter code below
                </Typography>
                <MuiOtpInput
                  gap={{ xl: 2, lg: 2, md: 1, xs: 0 }}
                  sx={{ maxWidth: '400px' }}
                  {...field}
                  length={6}
                  TextFieldsProps={{
                    placeholder: '0',
                    type: 'number',
                    inputProps: {
                      inputMode: 'numeric',
                      pattern: '[0-9]*',
                    },
                  }}
                />
                {!!error && (
                  <FormHelperText error sx={{ px: 2 }}>
                    {error.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />
          <FormTextField
            name='password'
            label='Password'
            type={showPassword ? 'text' : 'password'}
            autoComplete='on'
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge='end'
                  >
                    <Iconify
                      icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <FormTextField
            name='confirmPassword'
            label='Re-enter Password'
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete='on'
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge='end'
                  >
                    <Iconify
                      icon={
                        showConfirmPassword
                          ? 'eva:eye-fill'
                          : 'eva:eye-off-fill'
                      }
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Stack>

      <LoadingButton
        fullWidth
        size='large'
        type='submit'
        variant='contained'
        loading={isSubmitting}
        sx={{ mt: 6 }}
      >
        Reset my password
      </LoadingButton>
    </FormProvider>
  );
}
