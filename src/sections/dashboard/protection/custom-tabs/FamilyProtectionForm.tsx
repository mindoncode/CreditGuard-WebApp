import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  ClickAwayListener,
  IconButton,
  InputAdornment,
  Tooltip,
  Typography,
} from '@mui/material';
import { differenceInDays, format } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import * as Yup from 'yup';

import { Image, Text } from '../../../../components';
import {
  FormDateField,
  FormProvider,
  FormTextField,
} from '../../../../components/form';
import SubText from '../../../../components/SubText';
import { createProtectionThunk } from '../../../../redux/protection/thunk';
import { ICONS } from '../../../../utils';

function FamilyProtectionForm(props: any) {
  const {
    onAddDependent,
    createProtection,
    protection,
    showExtendedDetails = false,
    submitButtonText = 'Add a Dependent',
  } = props;

  const [open, setOpen] = React.useState(false);
  const [showSSN, setShowSSN] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);

  const CreateAccountSchema = Yup.object().shape({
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
    ssn: Yup.string()
      .label('SSN')
      .length(9)
      .matches(/^\d{9}$/, 'SSN must be only Number'),
    dateOfBirth: Yup.date()
      .label('Date of Birth')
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
  });

  const [changeValues, setChangeValues] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    ssn: '',
    dateOfBirth: '',
  });
  const defaultValues = {
    firstName: '',
    middleName: '',
    lastName: '',
    ssn: '',
    dateOfBirth: '',
  };

  const methods = useForm({
    resolver: yupResolver(CreateAccountSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    const localDate = new Date(data.dateOfBirth);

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
      'dd-MM-yyyy',
    );

    const newFamilyMember = { ...data, dateOfBirth: utcDate };
    await createProtection({
      family: [...protection.data.family, newFamilyMember],
    });
    reset();
    if (onAddDependent) {
      onAddDependent();
    }
  };
  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (width >= 768) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box className='flex flex-col gap-8'>
        <Box className='flex flex-col gap-8'>
          <Text
            title={submitButtonText}
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-6'>
            <Box className='flex flex-col md:flex-row gap-4'>
              <Box className='flex flex-col gap-2 w-full'>
                <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                  First Name
                  <SubText title='*' kind='content' classes='!text-red-500' />
                </Typography>
                <Box className='flex w-full relative'>
                  <FormTextField
                    name='firstName'
                    label='First Name'
                    placeholder='First Name'
                    color='secondary'
                  />
                  {!errors.firstName && changeValues.firstName && (
                    <Image
                      source={ICONS.radioButtonCheckIcon}
                      classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                    />
                  )}
                </Box>
              </Box>
              <Box className='flex flex-col gap-2 w-full'>
                <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                  Middle Initial
                </Typography>
                <Box className='flex w-full relative'>
                  <FormTextField
                    name='middleName'
                    placeholder='M'
                    label='Middle Initial'
                    color='secondary'
                  />
                  {!errors.middleName && changeValues.middleName && (
                    <Image
                      source={ICONS.radioButtonCheckIcon}
                      classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                    />
                  )}
                </Box>
              </Box>
              <Box className='flex flex-col gap-2 w-full'>
                <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                  Last Name
                  <SubText title='*' kind='content' classes='!text-red-500' />
                </Typography>
                <Box className='flex w-full relative'>
                  <FormTextField
                    name='lastName'
                    placeholder='Last Name'
                    label='Last Name'
                    color='secondary'
                  />
                  {!errors.lastName && changeValues.lastName && (
                    <Image
                      source={ICONS.radioButtonCheckIcon}
                      classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                    />
                  )}
                </Box>
              </Box>
            </Box>
            <Box className='flex flex-col md:flex-row gap-4'>
              <Box className='flex flex-col gap-2 w-full'>
                <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                  SSN
                  <SubText title='*' kind='content' classes='!text-red-500' />
                </Typography>
                <Box className='flex w-full relative'>
                  <FormTextField
                    name='ssn'
                    label='SSN'
                    color='secondary'
                    placeholder='SSN'
                    hint='SSN'
                    type={showSSN ? 'text' : 'password'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end' className='!mr-[10px]'>
                          <IconButton
                            onClick={() => setShowSSN(!showSSN)}
                            edge='end'
                          >
                            <Image
                              source={
                                showSSN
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
                  <SubText title='*' kind='content' classes='!text-red-500' />
                </Typography>
                <Box className='flex w-full relative'>
                  <FormDateField
                    name='dateOfBirth'
                    label='Date of Birth'
                    color='secondary'
                    maxDate={new Date()}
                    required
                  />
                  {!errors.birthDate && changeValues.dateOfBirth && (
                    <Image
                      source={ICONS.radioButtonCheckIcon}
                      classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                    />
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
          {showExtendedDetails ? (
            <Box className='flex flex-col gap-4'>
              <Text
                title='Family Subscription Details'
                kind='comment'
                classes='!font-semibold'
              />
              <Text
                title='By adding family members here, you are enrolling them in Family Protection from AIIDPRO. This protection includes $25,000 of insurance per family member and fraud restoration assistance. Your membership includes coverage for up to 3 children under 24 years old living at the address we have on file for the primary member. You can add additional family members for $5.00 each. By clicking on the "Save" button below, you agree to the family subscription details, to the Terms and Conditions, acknowledge receipt of our Privacy Policy and agree to its terms, and confirm your authorization for AIIDPRO to bill you $5.00 monthly for each additional family member beyond 3.'
                kind='content'
                classes='!text-gray-500'
              />
            </Box>
          ) : (
            <Box className='w-full md:!w-fit'>
              <ClickAwayListener onClickAway={handleTooltipClose}>
                <Tooltip
                  title={
                    <Box className='flex  rounded-3xl  !bg-black'>
                      <Box className='flex flex-col !p-8 gap-4 w-full'>
                        <Text
                          title='Family Subscription Details By adding family members here, you are enrolling them in Family Protection. This protection includes $25.000 of identity theft insurance underwritten by AIG. per family member as well as fraud restoration assistance. Your membership includes coverage for up to 3 children under 24 years old living at the address we have on he for the onmary member. You can add additional tamily members for 55.00 each. By clicking on the "Save button below vou aaree to the tamilv subscription details, to the Terms and Conditions, acknowledge receipt of our Privacy Policy and agree to its terms, and confirm your authorization for identityl@ to bill von S5 00 menthlu far each additional famil member bevond?'
                          kind='comment'
                          classes='!text-white'
                        />
                      </Box>
                    </Box>
                  }
                  PopperProps={{
                    disablePortal: true,
                  }}
                  open={open}
                  placement={`${fullScreen ? 'right' : 'top'}`}
                  arrow
                  componentsProps={{
                    tooltip: {
                      sx: {
                        minWidth: fullScreen ? 720 : 362,
                        bgcolor: '#000000',
                        '& .MuiTooltip-arrow': {
                          color: '#000000',
                        },
                        '& .MuiTooltip-tooltip': {
                          padding: '0 !important',
                        },
                      },
                    },
                  }}
                >
                  <Box
                    sx={{ display: 'flex', alignItems: 'center' }}
                    className='flex flex-row gap-1 cursor-pointer'
                  >
                    <Image source={ICONS.infoCircleDark} classes='w-4 h-4' />
                    <Box onClick={() => setOpen(true)}>
                      <Text
                        title='Learn More about Family Protection'
                        kind='comment'
                        classes='underline !text-gray-90080 !font-semibold'
                      />
                    </Box>
                  </Box>
                </Tooltip>
              </ClickAwayListener>
            </Box>
          )}
          <LoadingButton
            fullWidth
            size='large'
            type='submit'
            variant='contained'
            className='!h-[56px] !bg-black hover:!bg-red-500'
            loading={isSubmitting}
          >
            <Box className='flex flex-row gap-2 items-center'>
              <Image source={ICONS.plusWhiteIcon} classes='w-4 h-4' />
              <Text
                title={submitButtonText}
                kind='content'
                classes='!text-white'
              />
            </Box>
          </LoadingButton>
        </Box>
      </Box>
    </FormProvider>
  );
}

export default connect(({ protection }) => ({ protection }), {
  createProtection: createProtectionThunk,
})(FamilyProtectionForm);
