import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  IconButton,
  InputAdornment,
  Link,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link as RouterLink } from 'react-router-dom';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import { FormProvider, FormTextField } from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import { PATH_HOME } from '../../../routes/paths';
import { Any } from '../../../types';
import { ICONS } from '../../../utils';

export default function LoginForm() {
  const { login } = useAuth();
  const theme: Any = useTheme();

  const [showPassword, setShowPassword] = useState(false);
  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email('Email must be a valid email address')
      .required('Email is required'),
    password: Yup.string().required('Password is required'),
  });

  const [changeValues, setChangeValues] = useState({
    email: '',
    password: '',
    remember: true,
  });

  const defaultValues = {
    email: '',
    password: '',
    remember: true,
  };

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
  });

  const {
    setError,
    setValue,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      await login(data.email, data.password);
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'UserNotFoundException') {
        customErrorMessage = "You're not registered yet 👀";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'NotAuthorizedException') {
        customErrorMessage = 'Oops, incorrect password 👀';
        setError('password', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'UserNotConfirmedException') {
        customErrorMessage = "Oops, you're not verified yet 😬";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
      setValue('password', '');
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
      <Box className='flex flex-col gap-6'>
        <Box className='flex flex-col gap-2'>
          <Text
            title='E-mail'
            kind='content'
            classes='!font-semibold !text-gray-80010'
          />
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
        <Box className='flex flex-col gap-2'>
          <Text
            title='Password'
            kind='content'
            classes='!font-semibold !text-gray-80010'
          />
          <Box className='flex w-full relative'>
            <FormTextField
              name='password'
              label='Password'
              type={showPassword ? 'text' : 'password'}
              placeholder='Please enter your password'
              autoComplete='on'
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end' className='!mr-[10px]'>
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge='end'
                    >
                      <Image
                        source={
                          showPassword
                            ? ICONS.inputEyeShowIcon
                            : ICONS.inputEyeHideIcon
                        }
                        classes='w-6 h-6'
                      />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {!errors.password && changeValues.password && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-12 top-3.5'
              />
            )}
          </Box>
        </Box>
      </Box>
      <Typography
        variant='body2'
        sx={{
          mt: 3,
          mb: 1,
        }}
        className='!text-gray-500 !leading-[19.6px]'
      >
        By proceeding, I acknowledge that I have read and accept{' '}
        <Link component={RouterLink} to={PATH_HOME.termsAndConditions}>
          Terms Of Service
        </Link>{' '}
        and the{' '}
        <Link component={RouterLink} to={PATH_HOME.privacyPolicy}>
          Privacy Policy
        </Link>
      </Typography>

      <LoadingButton
        fullWidth
        size='large'
        type='submit'
        className='!h-[56px]'
        variant='contained'
        loading={isSubmitting}
        sx={{ mt: 4, background: theme.palette.main }}
      >
        log in
      </LoadingButton>
    </FormProvider>
  );
}
