import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, Divider, Typography, useTheme } from '@mui/material';
import { differenceInDays, format } from 'date-fns';
import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import {
  FormCheckbox,
  FormDateField,
  FormProvider,
  FormSelect,
  FormTextField,
} from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import {
  getAddressThunk,
  updateAddressThunk,
} from '../../../redux/address/thunk';
import { getUserThunk, updateUserThunk } from '../../../redux/user/thunk';
import { Any } from '../../../types';
import { ICONS } from '../../../utils';
import { usStates } from '../../../utils/address';

function UpdateAccountForm({
  getUser,
  getAddress,
  user,
  address,
  updateUser,
  updateAddress,
}: any) {
  const theme: Any = useTheme();

  const { updateUserName } = useAuth();

  useEffect(() => {
    getUser();
    getAddress();
  }, []);

  const [changeValues, setChangeValues] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    // suffix: '',
    birthDate: '',
    gender: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    currentAddress: false,
    allowSmsAlerts: false,
    allowMarketingEmails: false,
  });
  const LoginSchema = Yup.object().shape({
    firstName: Yup.string().label('First Name').min(2).max(10).required(),
    middleName: Yup.string()
      .label('Middle Initial')
      .test(
        'single-character-or-empty',
        'Value must be a single character or an empty string',
        (value) =>
          !value ||
          value === '' ||
          (typeof value === 'string' && value.length <= 1),
      ),
    lastName: Yup.string().label('Last Name').min(2).max(10).required(),
    email: Yup.string().label('Email').email().required(),
    phone: Yup.string()
      .label('Phone Number')
      .matches(/^\+[0-9]+$/, 'Phone number must be in format +X XXX XXX XXX')
      .required(),
    // suffix: Yup.string().label('Suffix').required(),
    birthDate: Yup.date()
      .label('Date Of Birth')
      .typeError('Date Of Birth is required')
      .required()
      .test(
        'Is date greater',
        "Date Of Birth cannot be greater than today's date",
        (value) => {
          if (!value) return true;
          return differenceInDays(new Date(), value) >= 0;
        },
      ),
    gender: Yup.string()
      .label('Gender')
      .required()
      .oneOf(['male', 'female'], 'invalid gender'),
    street: Yup.string().label('Address').required(),
    city: Yup.string().label('City').required(),
    state: Yup.string().label('State').required(),
    zipCode: Yup.string()
      .label('Zip Code')
      .matches(/^\d{5}$/, 'Zip Code must be exactly 5 digits number')
      .required(),
    currentAddress: Yup.bool(),
    allowSmsAlerts: Yup.bool(),
    allowMarketingEmails: Yup.bool(),
  });
  const methods = useForm({
    resolver: yupResolver(LoginSchema),

    defaultValues: useMemo(() => {
      return {
        firstName: user.data?.firstName || '',
        middleName: user.data?.middleName || '',
        lastName: user.data?.lastName || '',
        email: user.data?.email || '',
        phone: user.data?.phone || '',
        // suffix: '',
        birthDate: new Date(user.data?.birthDate) || '',
        gender: user.data?.gender || '',
        street: address.data?.street || '',
        city: address.data?.city || '',
        state: address.data?.state || '',
        zipCode: address.data?.zipCode || '',
        currentAddress: address.data?.currentAddress || true,
        allowSmsAlerts: user.data?.allowSmsAlerts || true,
        allowMarketingEmails: user.data?.allowMarketingEmails || true,
      };
    }, [user.data, address.data]),
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      if (
        user.data?.firstName !== data.firstName ||
        user.data?.middleName !== data.middleName ||
        user.data?.lastName !== data.lastName
      ) {
        await updateUserName({
          firstName: data.firstName,
          middleName: data.middleName,
          lastName: data.lastName,
        });
      }
      const localDate = new Date(data.birthDate);
      const utcDate = format(
        new Date(
          Date.UTC(
            localDate.getFullYear(),
            localDate.getMonth(),
            localDate.getDate(),
            localDate.getHours(),
            localDate.getMinutes(),
            localDate.getSeconds(),
            localDate.getMilliseconds(),
          ),
        ),
        'yyyy-MM-dd',
      );
      const createdUser = await updateUser({
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        birthDate: utcDate,
        gender: data.gender,
        allowSmsAlerts: data.allowSmsAlerts,
        allowMarketingEmails: data.allowMarketingEmails,
      });
      if (createdUser.error) {
        toast.error('Failed to create profile');
        return;
      }

      const createdAddress = await updateAddress({
        addressId: address.data?.id,
        address: {
          street: data.street,
          city: data.city,
          state: data.state,
          country: 'US',
          zipCode: data.zipCode,
          currentAddress: data.currentAddress,
        },
      });

      if (createdAddress.error) {
        toast.error('Failed to save address');
      }
    } catch (error: any) {
      const customErrorMessage: string = error.message;
      toast.error(customErrorMessage);
    }
  };
  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  const genders = [
    {
      value: '',
      label: 'Sex',
    },
    {
      value: 'male',
      label: 'Male',
    },
    {
      value: 'female',
      label: 'Female',
    },
  ];

  // const Suffixs = [
  //   {
  //     value: 'suffix',
  //     label: 'Suffix',
  //   },
  //   {
  //     value: 'suffix1',
  //     label: 'Suffix1',
  //   },
  //   {
  //     value: 'suffix2',
  //     label: 'Suffix2',
  //   },
  // ];

  const states = [
    {
      value: '',
      label: 'State',
    },
    ...usStates.map((state) => ({
      value: state.abbreviation,
      label: state.name,
    })),
  ];

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box className='flex flex-col gap-12'>
        <Box className='flex flex-col gap-6'>
          <Box className='flex flex-col gap-2'>
            <Text
              title='Personal Information'
              kind='caption'
              classes='!font-semibold'
            />
            <Text
              title='AIIDPRO will use your e-mail address or phone number in the event we need to contact you regarding Credit or Identity activity alerts. Please provide the best contact information for this purpose.'
              kind='content'
              classes='!text-gray-500'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Box className='flex flex-col md:flex-row gap-4 justify-between'>
              <Box className='flex w-full relative'>
                <FormTextField
                  name='firstName'
                  label='First Name'
                  placeholder='Johnn'
                  color='secondary'
                />
                {!errors.firstName && changeValues.firstName && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
              <Box className='flex w-full relative'>
                <FormTextField
                  name='middleName'
                  label='First Name'
                  placeholder='Johnn'
                  color='secondary'
                />
                {!errors.middleName && changeValues.middleName && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
              <Box className='flex w-full relative'>
                <FormTextField
                  name='lastName'
                  label='Last Name'
                  placeholder='Oliver'
                  color='secondary'
                />
                {!errors.lastName && changeValues.lastName && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
              <Box className='flex w-full relative'>
                <FormDateField
                  name='birthDate'
                  label='Date of Birth'
                  color='secondary'
                  placeholder='03/12/1991'
                  maxDate={new Date()}
                  required
                />
              </Box>
              <Box className='flex w-full relative'>
                <FormSelect
                  name='gender'
                  label='Sex'
                  color='secondary'
                  data={genders}
                />
                {!errors.gender && changeValues.gender && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                  />
                )}
              </Box>
            </Box>
            <Box className='flex flex-col md:flex-row justify-between gap-4'>
              {/* <Box className='flex w-full relative'>
                <FormSelect
                  name='suffix'
                  label='Suffix'
                  color='secondary'
                  data={Suffixs}
                />
                {!errors.suffix && changeValues.suffix && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                  />
                )}
              </Box> */}
              <Box className='flex w-full relative'>
                <FormTextField
                  name='phone'
                  label='Phone Number'
                  placeholder='1234567890'
                  color='secondary'
                  disabled
                />
                {!errors.phone && changeValues.phone && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
              {/* </Box>
            <Box className='flex md:w-1/2 md:!pr-2'> */}
              <Box className='w-full relative'>
                <FormTextField
                  name='email'
                  label='email'
                  placeholder='email@gmail.com'
                  color='secondary'
                  disabled
                />
                {!errors.email && changeValues.email && (
                  <Image
                    source={ICONS.radioButtonCheckIcon}
                    classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                  />
                )}
              </Box>
            </Box>
            <FormCheckbox
              name='allowMarketingEmails'
              className='!items-center'
              color='secondary'
              label={
                <Typography variant='body2' className='!text-gray-500 flex-1'>
                  Opt-In for Marketing Email
                </Typography>
              }
            />
          </Box>
        </Box>
        <Box className='flex flex-col gap-4'>
          <Text
            title='Please enter the address of your primary residence.'
            kind='comment'
            classes='!font-semibold'
          />
          <Box className='flex flex-col md:flex-row w-full gap-4'>
            <Box className='flex w-full relative'>
              <FormTextField
                name='street'
                label='Street'
                placeholder='1823 Oxford dr'
                color='secondary'
              />
              {!errors.street && changeValues.street && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                />
              )}
            </Box>
            <Box className='flex w-full relative'>
              <FormTextField
                name='city'
                label='City'
                placeholder='Decatur'
                color='secondary'
              />
              {!errors.city && changeValues.city && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                />
              )}
            </Box>
          </Box>
          <Box className='flex flex-col md:flex-row w-full gap-4'>
            <Box className='flex w-full relative'>
              <FormSelect
                name='state'
                label='Address'
                color='secondary'
                data={states}
              />
              {!errors.state && changeValues.state && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                />
              )}
            </Box>
            <Box className='flex w-full relative'>
              <FormTextField
                name='zipCode'
                label='Zipcode'
                placeholder='35434'
                color='secondary'
              />
              {!errors.zipCode && changeValues.zipCode && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                />
              )}
            </Box>
          </Box>
          <FormCheckbox
            name='currentAddress'
            className='!items-start lg:!items-center'
            color='secondary'
            label={
              <Typography variant='body2' className='!text-gray-500 flex-1'>
                I have been at my current address for six months or more.
              </Typography>
            }
          />
          <FormCheckbox
            name='allowSmsAlerts'
            className='!items-start lg:!items-center'
            color='secondary'
            label={
              <Typography variant='body2' className='!text-gray-500 flex-1'>
                Send me credit and identity alerts via text messaging, if
                available
              </Typography>
            }
          />
        </Box>
        <Divider className='mb-[56px]' />
        <Box className='flex justify-center'>
          <Box className='flex h-14 w-full md:w-[315px]'>
            <LoadingButton
              fullWidth
              size='large'
              type='submit'
              className='!h-[56px] !text-base !font-light'
              variant='contained'
              loading={isSubmitting}
              sx={{ background: theme.palette.main }}
            >
              Update Account
            </LoadingButton>
          </Box>
        </Box>
      </Box>
    </FormProvider>
  );
}

export default connect(({ user, address }) => ({ user, address }), {
  getUser: getUserThunk,
  getAddress: getAddressThunk,
  updateUser: updateUserThunk,
  updateAddress: updateAddressThunk,
})(UpdateAccountForm);
