import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link as RouterLink } from 'react-router-dom';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import {
  FormCheckbox,
  FormProvider,
  FormTextField,
} from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import SubText from '../../../components/SubText';
import useAuth from '../../../hooks/useAuth';
import { PATH_HOME } from '../../../routes/paths';
import { ICONS, IMAGES } from '../../../utils';

function CreateAccountForm() {
  const { register, updateUserName, deleteUser, userData } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [passwordRule, setPasswordRule] = useState(
    Yup.string().label('Password'),
  );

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
    email: Yup.string().label('Email').email().required(),
    password: passwordRule,
    // question: Yup.string().label('question').required(),
    // answer: Yup.string().label('Answer').required(),
    agreeTerms: Yup.bool()
      .label('Terms and conditions agreement')
      .oneOf([true], 'Terms and conditions agreement is required'),
    agreeTrials: Yup.bool()
      .label('Free trial agriment')
      .oneOf([true], 'Free trial agreement is required'),
  });

  const initData = {
    email: userData?.email,
    password: '',
    firstName: userData?.firstName || '',
    lastName: userData?.lastName || '',
    middleName: userData?.middleName || '',
    agreeTerms: !!userData?.email,
    agreeTrials: !!userData?.email,
  };

  const [changeValues, setChangeValues] = useState({ ...initData });
  const defaultValues = { ...initData };

  const methods = useForm({
    resolver: yupResolver(CreateAccountSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    setError,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      if (!userData?.isEmailVerified && data.email !== userData?.email) {
        if (userData?.email) {
          await deleteUser();
        }
        await register(data.email as string, data.password, { ...data });
      } else {
        await updateUserName(data);
      }
      // send email to FirstPromoter
      window.fpr('referral', { email: data.email });
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'UsernameExistsException') {
        customErrorMessage = 'This email is already registered 👀';
        setError('email', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'InvalidParameterException') {
        customErrorMessage = 'Invalid parameters provided. 👀';
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
    }
  };

  const getPasswordRule = (
    newEmail: string | undefined,
    userEmail: string | undefined,
  ) => {
    const passwordRuleLocal = Yup.string().label('Password');

    if (newEmail !== userEmail) {
      return passwordRuleLocal
        .matches(/[A-Z]/, 'requires an uppercase')
        .matches(/[a-z]/, 'requires a lowercase')
        .matches(/[0-9]/, 'requires a number')
        .matches(/\W/, 'requires a symbol')
        .min(8)
        .required();
    }

    return passwordRuleLocal;
  };

  useEffect(() => {
    setPasswordRule(getPasswordRule(userData?.email, undefined));
  }, []);

  useEffect(() => {
    setPasswordRule(getPasswordRule(changeValues.email, userData?.email));
  }, [changeValues.email]);

  useEffect(() => {
    const subscription = watch((value: any) => {
      setChangeValues((v) => ({ ...v, ...value }));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // const questions = [
  //   {
  //     value: 'choose',
  //     label: 'Choose a security question',
  //   },
  //   {
  //     value: 'animal',
  //     label: 'What was the name of your first stuffed animal?',
  //   },
  // ];

  return (
    <Box className='w-full'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Box className='flex flex-col xl:flex-row gap-[56px] xl:gap-20'>
          <Box className='flex xl:w-[727px] flex-col'>
            <Box className='flex flex-col gap-6 xl:gap-[56px]'>
              <Box className='flex flex-col gap-1'>
                <Text title='Create Your Account' kind='title' />
              </Box>
              <Box className='flex flex-col gap-8'>
                <Box className='flex flex-col gap-4 xl:gap-6'>
                  <Box className='flex flex-col xl:flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        First Name
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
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
                          label='Middle Initial'
                          placeholder='Middle Initial'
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
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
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
                  <Box className='flex flex-col xl:flex-row gap-4'>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Email
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          disabled={userData?.isEmailVerified}
                          name='email'
                          placeholder='Email'
                          label='Email'
                          color='secondary'
                        />
                        {!errors.email && changeValues.email && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Password
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='password'
                          placeholder={
                            userData?.email &&
                            userData?.email === changeValues.email
                              ? '********'
                              : 'Create Password'
                          }
                          label='Password'
                          color='secondary'
                          type={showPassword ? 'text' : 'password'}
                          autoComplete='on'
                          disabled={
                            userData?.email &&
                            userData?.email === changeValues.email
                          }
                          InputProps={{
                            endAdornment: (
                              <InputAdornment
                                position='end'
                                className='!mr-[10px]'
                              >
                                <IconButton
                                  disabled={
                                    userData?.email !== undefined &&
                                    userData?.email === changeValues.email
                                  }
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
                  {/* <Box className='flex flex-col gap-4'>
                    <Box className='flex flex-col gap-4'>
                      <Box className='flex flex-col gap-1'>
                        <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                          Security question
                          <SubText
                            title='*'
                            kind='content'
                            classes='!text-red-500'
                          />
                        </Typography>
                        <Text
                          title='Choose a security question that only you can answer.'
                          classes='!text-xs !text-gray-500'
                        />
                      </Box>
                      <Box className='flex w-full relative'>
                        <FormSelect
                          name='question'
                          label='Question'
                          color='secondary'
                          data={questions}
                        />
                        {!errors.question && changeValues.question && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-2 w-full'>
                      <Typography className='!font-semibold !text-gray-80010 !text-sm break-all'>
                        Answer
                        <SubText
                          title='*'
                          kind='content'
                          classes='!text-red-500'
                        />
                      </Typography>
                      <Box className='flex w-full relative'>
                        <FormTextField
                          name='answer'
                          label='Answer'
                          placeholder='Enter your answer here'
                          color='secondary'
                        />
                        {!errors.answer && changeValues.answer && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                      </Box>
                    </Box>
                  </Box> */}
                </Box>
                <Box className='flex flex-col gap-1'>
                  <FormCheckbox
                    name='agreeTerms'
                    color='secondary'
                    className='!items-start'
                    label={
                      <Box className='!text-gray-500 !flex-1'>
                        <Typography
                          variant='body2'
                          sx={{ wordBreak: 'break-word' }}
                          className='md:pr-4'
                        >
                          By checking this box and clicking “Next” you agree to
                          be bound by the{' '}
                          <Link
                            component={RouterLink}
                            to={PATH_HOME.termsAndConditions}
                          >
                            Terms of Service Agreement
                          </Link>{' '}
                          ,{' '}
                          <Link
                            component={RouterLink}
                            to={PATH_HOME.privacyPolicy}
                          >
                            Privacy Policy
                          </Link>
                          , and to receive important notices and{' '}
                          <Link
                            component={RouterLink}
                            to={PATH_HOME.otherElectronicCommunications}
                          >
                            other communications electronically
                          </Link>
                          .
                        </Typography>
                        <Typography variant='body2' className='!mt-2'>
                          {`By submitting your information to AIIDPRO, you're giving
                        explicit consent for AIIDPRO, its representatives, or
                        any authorized third party acting on their behalf, to
                        contact you via email, call, or text (including through
                        automated means like auto-dialing systems or
                        pre-recorded/artificial voice messages) at any number
                        you provide, even if it's on a corporate, state,
                        federal, or national Do-Not-Call list. This could be for
                        any reason, including marketing. Standard text messaging
                        and data rates might apply. This consent isn't mandatory
                        for purchasing any goods or services. For direct
                        assistance, contact us at 866-866-7486.`}
                        </Typography>
                      </Box>
                    }
                  />
                  {errors.agreeTerms && !changeValues.agreeTerms && (
                    <Box className='flex ml-3'>
                      <Text
                        title={errors.agreeTerms.message}
                        kind='content'
                        classes='!text-[#FF0909]'
                      />
                    </Box>
                  )}
                </Box>
                <Box className='flex flex-col gap-1'>
                  <FormCheckbox
                    name='agreeTrials'
                    className='!items-start'
                    color='secondary'
                    label={
                      <Typography
                        variant='body2'
                        className='!text-gray-500 !flex-1'
                      >
                        Enrolling in AIIDPRO&apos;s 7-day free trial signifies
                        agreement to our terms, which include a strict no refund
                        no charge back policy after the trial. This policy will
                        continue to apply to any paid subscriptions initiated
                        the trial period ends. We strongly advise you to fully
                        utilize the trial to determine whether AIIDPRO&apos;s
                        services meet your specific requirements.
                      </Typography>
                    }
                  />
                  {errors.agreeTrials && !changeValues.agreeTrials && (
                    <Box className='flex ml-3'>
                      <Text
                        title={errors.agreeTrials.message}
                        kind='content'
                        classes='!text-[#FF0909]'
                      />
                    </Box>
                  )}
                </Box>
                <Grid sx={{ flexGrow: 1 }} container spacing={2}>
                  <Grid item xs={12}>
                    <Grid container justifyContent='center'>
                      <LoadingButton
                        fullWidth
                        size='large'
                        type='submit'
                        className='!h-[56px]'
                        variant='contained'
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
            bg-gray-900 xl:min-w-[552px] h-[400px]  xl:h-[645px] !px-[25px] 
            !py-8 xl:!py-[52px] md:!px-[98px] items-center'
          >
            <Image
              source={IMAGES.createAccountBGAdv}
              classes=' absolute top-0  w-full !h-full fit-content !rounded-[32px] '
            />
            <Box className='flex flex-col gap-8 xl:gap-[50px] !z-0'>
              <Box className='flex justify-center'>
                <Image
                  source={IMAGES.createAccountAdv}
                  classes='w-[187.8px] h-[208.05px] xl:w-[302.24px] xl:h-[367px]'
                />
              </Box>
              <Box className='flex flex-col z-0 w-full items-center justify-center'>
                <Box className='flex flex-col gap-2 xl:gap-4  xl:w-[356px] !justify-center !text-center'>
                  <Text
                    title='Welcome to AIIDPRO'
                    kind='subtitle2'
                    classes='!text-white'
                  />
                  <Box className='flex flex-col xl:gap-4'>
                    <Text
                      title='Unlock the power of personalized insights and informed decisions with AIIDPRO.'
                      kind='content'
                      classes='!text-white-70'
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}

export default CreateAccountForm;
