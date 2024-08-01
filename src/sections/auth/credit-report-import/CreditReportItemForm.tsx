import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, IconButton, InputAdornment, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import { FormProvider, FormTextField } from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import { ENVIRONMENT } from '../../../config';
import { createReportThunk } from '../../../redux/report/thunk';
import { getUserThunk, updateUserThunk } from '../../../redux/user/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';
import { updateStripePlan } from '../../../utils/stripe';

function CreditReportItemForm({
  createReport,
  getUser,
  updateUser,
  user,
  bureau = 'IdentityIQ',
}: AnyObject) {
  const [showPassword, setShowPassword] = React.useState(false);
  useEffect(() => {
    getUser();
  }, []);

  const ForgetPasswordSchema = Yup.object().shape({
    username: Yup.string().label('Username').required(),
    password: Yup.string().label('Password').required().min(6),
  });

  const [changeValues, setChangeValues] = useState({
    username: '',
    password: '',
  });

  const defaultValues = {
    username: '',
    password: '',
  };

  const methods = useForm({
    resolver: yupResolver(ForgetPasswordSchema),
    defaultValues,
  });

  const {
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const handleChangePlan = async () => {
    await updateStripePlan(
      `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.importCreditReport}`,
    );
  };

  const onSubmit = async (data: any) => {
    try {
      const updatedUser = await updateUser({
        ...user.data,
        bureauCredentials: [
          {
            username: data.username,
            password: data.password,
            bureau,
          },
        ],
      });
      if (updatedUser.error) {
        toast.error('Failed to updated Credentials');
        return;
      }
      const createdReport = await createReport();
      if (createdReport.error) {
        toast.error('Failed to create report');
        return;
      }
      await getUser();
    } catch (error) {
      toast.error('Something went wrong');
    }
  };
  useEffect(() => {
    const mySubscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => mySubscription.unsubscribe();
  }, [watch]);
  return (
    <Box className='mt-[56px]'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <Box className='flex flex-col gap-2'>
            <Text title='Username' kind='content' classes='!font-semibold' />
            <Box className='flex w-full relative'>
              <FormTextField
                name='username'
                label='Username'
                placeholder='Please enter username'
              />
              {!errors.username && changeValues.username && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                />
              )}
            </Box>
          </Box>
          <Box className='flex flex-col gap-2'>
            <Text title='Password' kind='content' classes='!font-semibold' />
            <Box className='flex w-full relative'>
              <FormTextField
                name='password'
                label='Password'
                type={showPassword ? 'text' : 'password'}
                placeholder='Please enter password'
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
        </Stack>
        {errors.afterSubmit && (
          <Box className='flex flex-row !bg-white rounded-2xl gap-[10px] p-4 mt-4'>
            <Image source={ICONS.triangleExcalmationRed} classes='w-6 h-6' />
            <Text
              title='If you are unable to provide valid login credentials to one of the approved external credit monitoring service providers, you must select one of our plans that include credit data.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        )}
        <Box className='flex items-center flex-col-reverse md:flex-row md:justify-between mt-[38px] gap-8 lg:gap-0'>
          <Box className='flex justify-center'>
            <LoadingButton
              size='large'
              className='!w-fit hover:!bg-transparent !p-0 !h-fit'
              onClick={handleChangePlan}
            >
              <Text
                title='Select another plan'
                kind='comment'
                classes='underline  !text-black !normal-case'
              />
            </LoadingButton>
          </Box>
          <Box className='w-full md:w-fit'>
            <LoadingButton
              size='large'
              type='submit'
              variant='contained'
              loading={isSubmitting}
              className='w-full lg:!min-w-[207px] !px-0 lg:w-[207px] min-h-[56px]'
            >
              <Text
                title='Import Credit Reports'
                kind='comment'
                classes='!-tracking-[0.01em]'
              />
            </LoadingButton>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}

export default connect(
  ({ user }) => ({
    user,
  }),
  {
    updateUser: updateUserThunk,
    getUser: getUserThunk,
    createReport: createReportThunk,
  },
)(CreditReportItemForm);
