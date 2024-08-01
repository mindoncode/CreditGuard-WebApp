import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, IconButton, InputAdornment, useTheme } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import { FormProvider, FormTextField } from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import { Any } from '../../../types';
import { ICONS } from '../../../utils';

function Password() {
  const { changePassword } = useAuth();
  const theme: Any = useTheme();

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [changeValues, setChangeValues] = useState({
    oldPass: '',
    newPass: '',
    confirmPass: '',
  });
  const chema = Yup.object().shape({
    oldPass: Yup.string()
      .label('Password')
      .required()
      .matches(/[A-Z]/, 'requires an uppercase')
      .matches(/[a-z]/, 'requires a lowercase')
      .matches(/[0-9]/, 'requires a number')
      .matches(/\W/, 'requires a symbol')
      .min(8),
    newPass: Yup.string()
      .label('New Password')
      .required()
      .matches(/[A-Z]/, 'requires an uppercase')
      .matches(/[a-z]/, 'requires a lowercase')
      .matches(/[0-9]/, 'requires a number')
      .matches(/\W/, 'requires a symbol')
      .min(8),
    confrimPass: Yup.string()
      .oneOf([Yup.ref('newPass'), null], 'Passwords must match')
      .required(),
  });
  const defaultValues = {
    oldPass: '',
    newPass: '',
    confirmPass: '',
  };
  const methods = useForm({
    resolver: yupResolver(chema),
    defaultValues,
  });

  const {
    setError,
    reset,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      await changePassword(data.oldPass, data.newPass);
      toast.info('Password Updated');
      reset();
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'NotAuthorizedException') {
        customErrorMessage = 'Oops, incorrect password 👀';
        setError('oldPass', { type: 'manual', message: customErrorMessage });
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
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
        <Box className='flex flex-col'>
          <Text
            title='Change Password'
            kind='caption'
            classes='!text-semibold !mb-2'
          />
          <Text
            title={`To change your password, please complete the password and secret fields below. You'll need to choose a password that contains at least eight characters (numbers or letters) with no spaces in between. Your password is case-sensitive.`}
            kind='content'
            classes='!text-gray-500'
          />
          <Text
            title='Click "Update" to complete your password change. Your new password can be used immediately. If you write your new password down, be sure to keep it in a safe place.'
            kind='content'
            classes='!text-gray-500'
          />
        </Box>
        <Box className='flex flex-col md:flex-row gap-4 justify-between'>
          <Box className='flex w-full relative'>
            <FormTextField
              name='oldPass'
              label='Old Password'
              placeholder='Old Password'
              color='secondary'
              type={showOldPassword ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end' className='!mr-[10px]'>
                    <IconButton
                      onClick={() => setShowOldPassword(!showOldPassword)}
                      edge='end'
                    >
                      <Image
                        source={
                          showOldPassword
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
            {!errors.oldPass && changeValues.oldPass && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-12 top-3.5'
              />
            )}
          </Box>
          <Box className='flex w-full relative'>
            <FormTextField
              name='newPass'
              label='New Password'
              placeholder='New Password'
              color='secondary'
              type={showNewPassword ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end' className='!mr-[10px]'>
                    <IconButton
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      edge='end'
                    >
                      <Image
                        source={
                          showNewPassword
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
            {!errors.newPass && changeValues.newPass && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-12 top-3.5'
              />
            )}
          </Box>
          <Box className='flex w-full relative'>
            <FormTextField
              name='confrimPass'
              label='Confirm Password'
              placeholder='Confirm Password'
              color='secondary'
              type={showConfirmPassword ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end' className='!mr-[10px]'>
                    <IconButton
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      edge='end'
                    >
                      <Image
                        source={
                          showConfirmPassword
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
            {!errors.confirmPass && changeValues.confirmPass && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-12 top-3.5'
              />
            )}
          </Box>
        </Box>
      </Box>
      <Box className='flex justify-center w-full !mt-14'>
        <Box className='flex h-14 w-full md:w-[315px]'>
          <LoadingButton
            fullWidth
            size='large'
            type='submit'
            className='!h-[56px]'
            variant='contained'
            loading={isSubmitting}
            sx={{ background: theme.palette.main }}
          >
            Update Password
          </LoadingButton>
        </Box>
      </Box>
    </FormProvider>
  );
}

export default Password;
