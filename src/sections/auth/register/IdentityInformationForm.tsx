import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  Typography,
} from '@mui/material';
import { differenceInDays, format } from 'date-fns';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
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
import LoadingScreen from '../../../components/LoadingScreen';
import { toast } from '../../../components/NotiStackProvider';
import SubText from '../../../components/SubText';
import useAuth from '../../../hooks/useAuth';
import {
  createAddressThunk,
  getAddressThunk,
  updateAddressThunk,
} from '../../../redux/address/thunk';
import {
  createUserThunk,
  getUserThunk,
  updateUserThunk,
} from '../../../redux/user/thunk';
import { ICONS, IMAGES } from '../../../utils';
import { usStates } from '../../../utils/address';

function IdentityInformationForm({
  createUser,
  updateUser,
  createAddress,
  updateAddress,
  getUser,
  getAddress,
  goBackCallback,
  user,
  // handleNext,
}: Props & { goBackCallback: () => void }) {
  const { addUserPhoneNumber, userData } = useAuth();

  const [showSsn, setShowSsn] = useState(false);
  const [userAlreadyExists, setUserAlreadyExists] = useState(false);
  const [addressId, setAddressId] = useState(null);
  const [selectedGender, setSelectedGender] = useState('Male');

  const [isLoading, setIsLoading] = useState(false);

  const IdentityInformationSchema = Yup.object().shape({
    // ssn: Yup.string().label('SSN').length(4).required('required'),
    ssn: Yup.string()
      .label('SSN')
      .length(9)
      .matches(/^\d{9}$/, 'SSN must be only Number')
      .required('required'),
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
    phone: Yup.string()
      .label('Phone Number')
      .matches(/^\+[0-9]+$/, 'Phone number must be in format +1 XXX XXX XXX')
      .required(),
    gender: Yup.string()
      .label('Gender')
      .required()
      .oneOf(['male', 'female'], 'invalid gender'),
    allowSmsAlerts: Yup.bool(),
    street: Yup.string().label('Address').required(),
    city: Yup.string().label('City').required(),
    state: Yup.string().label('State').required(),
    zip: Yup.string()
      .label('Zip Code')
      .matches(/^\d{5}$/, 'Zip Code must be exactly 5 digits number')
      .required(),
    currentAddress: Yup.bool(),
  });

  const [changeValues, setChangeValues] = useState({
    ssn: '',
    birthDate: '',
    phone: '',
    gender: '',
    allowSmsAlerts: true,
    street: '',
    city: '',
    state: '',
    zip: '',
    currentAddress: true,
  });

  const defaultValues = {
    ssn: '',
    birthDate: '',
    phone: '',
    gender: 'male',
    allowSmsAlerts: true,
    street: '',
    city: '',
    state: '',
    zip: '',
    currentAddress: true,
  };

  const methods = useForm({
    resolver: yupResolver(IdentityInformationSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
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

      const userDataToSend = {
        firstName: userData?.firstName,
        middleName: userData?.middleName || '',
        lastName: userData?.lastName,
        email: userData?.email,
        phone: data.phone,
        ssn: data.ssn,
        birthDate: utcDate,
        gender: selectedGender.toLowerCase(),
        allowSmsAlerts: data.allowSmsAlerts,
        allowMarketingEmails: true,
        bureauCredentials: [],
      };

      const addressDataToSend = {
        street: data.street,
        city: data.city,
        state: data.state,
        country: 'US',
        zipCode: data.zip,
        currentAddress: data.currentAddress,
      };

      if (userAlreadyExists) {
        const updatedUser = await updateUser(userDataToSend);
        if (updatedUser.error) {
          toast.error('Failed to update profile');
          return;
        }

        if (
          !userData?.isPhoneNumberVerified &&
          data.phone !== userData?.phoneNumber
        ) {
          await addUserPhoneNumber(data.phone);
        }

        const updatedAddress = await updateAddress({
          address: addressDataToSend,
          addressId,
        });
        if (updatedAddress.error) {
          toast.error('Failed to update address');
        }

        window.location.reload();
      } else {
        const createdUser = await createUser(userDataToSend);

        if (createdUser.error) {
          toast.error(
            createdUser.payload.message ?? 'Failed to create profile',
          );
          return;
        }

        await addUserPhoneNumber(data.phone);

        const createdAddress = await createAddress(addressDataToSend);
        if (createdAddress.error) {
          toast.error('Failed to save address');
        }
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (userData?.isProfileCompleted) {
      (async () => {
        setIsLoading(true);
        try {
          const allData = await Promise.all([getUser(), getAddress()]);
          const tempUser = allData[0];
          const address = allData[1];

          if (!tempUser.type.includes('rejected') && address.payload?.id) {
            setAddressId(address.payload.id);

            reset({
              ...tempUser.payload,
              ...address.payload,
              zip: address.payload.zipCode,
              birthDate: new Date(tempUser.payload.birthDate),
            });
          } else {
            setUserAlreadyExists(false);
          }
        } catch (e) {
          setUserAlreadyExists(false);
        }
        setIsLoading(false);
      })();
    }
  }, [reset]);

  useEffect(() => {
    getUser();
  }, []);

  useEffect(() => {
    if (user) {
      setUserAlreadyExists(true);
    }
  }, [user]);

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

  if (isLoading) {
    return <LoadingScreen isFullScreen={false} />;
  }

  return (
    <Box className='w-full'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Box className='flex flex-col xl:flex-row gap-[56px] xl:gap-20'>
          <Box className='flex xl:w-[727px] flex-col'>
            <Box className='flex flex-col gap-6 xl:gap-[56px]'>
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
              <Text
                title='Current Address'
                kind='subtitle1'
                classes='flex xl:hidden mb-6'
              />
              <Box className='flex flex-col gap-8'>
                <Box className='flex flex-col gap-4 xl:gap-6'>
                  <Text
                    title='Current Address'
                    kind='subtitle1'
                    classes='hidden xl:flex mb-6'
                  />
                  <Box className='flex flex-col xl:flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Address
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='street'
                          label='Address'
                          placeholder='Address'
                          color='secondary'
                        />
                        {!errors.address && changeValues.street && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        City
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='city'
                          placeholder='City'
                          label='City'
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
                  </Box>
                  <Box className='flex flex-col xl:flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        State
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <Box className='flex w-full relative'>
                          <FormSelect
                            name='state'
                            label='State'
                            color='secondary'
                            placeholder='State'
                            data={states}
                          />
                        </Box>
                        {!errors.state && changeValues.state && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        ZIP
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='zip'
                          label='Zip'
                          placeholder='ZIP'
                          color='secondary'
                        />
                        {!errors.zipCode && changeValues.zip && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                  <FormCheckbox
                    name='currentAddress'
                    className='!items-start xl:!items-center'
                    color='secondary'
                    label={
                      <Typography
                        variant='body2'
                        className='!text-gray-500 flex-1'
                      >
                        I have been at my current address for six months or
                        more.
                      </Typography>
                    }
                  />
                </Box>
                <Box className='flex flex-col gap-6'>
                  <Text title='Identity Information' kind='subtitle1' />
                  <Box className='flex flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        SSN
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='ssn'
                          label='SSN'
                          color='secondary'
                          placeholder='SSN'
                          hint='SSN'
                          type={showSsn ? 'text' : 'password'}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment
                                position='end'
                                className='!mr-[10px]'
                              >
                                <IconButton
                                  onClick={() => setShowSsn(!showSsn)}
                                  edge='end'
                                >
                                  <Image
                                    source={
                                      showSsn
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
                        {!errors.ssn && changeValues.ssn && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Date of Birth
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormDateField
                          name='birthDate'
                          label='Date of Birth'
                          color='secondary'
                          maxDate={new Date()}
                          required
                        />
                      </Box>
                    </Box>
                  </Box>
                  <Box className='flex flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Phone Number
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          disabled={userData?.isPhoneNumberVerified}
                          name='phone'
                          label='Phone Number'
                          placeholder='+1234567890'
                          color='secondary'
                        />
                        {!errors.phone && changeValues.phone && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                  <FormCheckbox
                    name='allowSmsAlerts'
                    className='!items-start xl:!items-center'
                    color='secondary'
                    label={
                      <Typography
                        variant='body2'
                        className='!text-gray-500 flex-1'
                      >
                        Send me identity and credit monitoring alerts via SMS,
                        if available.
                      </Typography>
                    }
                  />
                  <Box className='flex flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Sex
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <RadioGroup
                        aria-labelledby='demo-radio-buttons-group-label'
                        defaultValue='level'
                        name='level'
                        className='flex gap-4 !flex-row'
                      >
                        {['Male', 'Female'].map((item, index) => (
                          <FormControlLabel
                            key={`${`key${index}`}`}
                            className={`!m-0 border cursor-pointer ${selectedGender === item ? 'border-green-500' : 'border-gray-100'} !bg-white  h-[56px]  !p-4 rounded-lg`}
                            sx={{
                              color: 'red',
                              '&.Mui-checked': {
                                color: 'green',
                              },
                            }}
                            onChange={() => setSelectedGender(item)}
                            value={item}
                            control={
                              <Radio
                                checked={item === selectedGender}
                                icon={
                                  <Image
                                    source={ICONS.unchecked}
                                    classes='w-6 h-6'
                                  />
                                }
                                checkedIcon={
                                  <Image
                                    source={ICONS.check}
                                    classes='w-6 h-6'
                                  />
                                }
                                className='!-mt-[1px] !p-0'
                              />
                            }
                            label={
                              <Text
                                classes='!ml-3 text-gray-500'
                                title={item}
                              />
                            }
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                  </Box>
                </Box>
                <Grid sx={{ flexGrow: 1 }} container spacing={2}>
                  <Grid item xs={12}>
                    <Grid container justifyContent='center'>
                      <LoadingButton
                        fullWidth
                        size='large'
                        type='submit'
                        variant='contained'
                        className='!h-[56px]'
                        loading={isSubmitting}
                      >
                        Next
                      </LoadingButton>
                    </Grid>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Box>
          <Box
            className='flex flex-col relative !rounded-[32px] 
            bg-gray-900 xl:min-w-[552px] h-[400px]  xl:h-[645px] !px-8 
            !py-8 xl:!py-[52px] md:!px-[98px] items-center'
          >
            <Image
              source={IMAGES.createAccountBGAdv}
              classes=' absolute top-0  w-full !h-full fit-content !rounded-[32px] '
            />
            <Box className='flex flex-col gap-6 xl:gap-[50px] !z-0'>
              <Box className='flex justify-center'>
                <Image
                  source={IMAGES.IdentifyInformationAdv}
                  classes='w-[187.8px] h-[228.05px] xl:w-[302.24px] xl:h-[367px]'
                />
              </Box>
              <Box className='flex flex-col z-0 w-full items-center justify-center'>
                <Box className='flex flex-col gap-2 w-[236px] xl:gap-4  md:w-[302px] !justify-center !text-center'>
                  <Text
                    title='An important step toward your financial well-being'
                    kind='subtitle2'
                    classes='!text-white'
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}

const propTypes = {
  createUser: PropTypes.func.isRequired,
  updateUser: PropTypes.func.isRequired,
  createAddress: PropTypes.func.isRequired,
  getUser: PropTypes.func.isRequired,
  getAddress: PropTypes.func.isRequired,
  updateAddress: PropTypes.func.isRequired,
  user: PropTypes.oneOfType([PropTypes.object]),
  // address: PropTypes.oneOfType([PropTypes.object]),
  // handleNext: PropTypes.func.isRequired,
};
type Props = InferProps<typeof propTypes>;
IdentityInformationForm.propTypes = propTypes;

export default connect(({ user, address }) => ({ user, address }), {
  createUser: createUserThunk,
  updateUser: updateUserThunk,
  createAddress: createAddressThunk,
  updateAddress: updateAddressThunk,
  getUser: getUserThunk,
  getAddress: getAddressThunk,
})(IdentityInformationForm);
