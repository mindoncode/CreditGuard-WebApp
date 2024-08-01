import { Box, Grid, Step, StepLabel, Stepper } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Image } from '../../../components';
import Logo from '../../../components/Logo';
import useAuth from '../../../hooks/useAuth';
import { COLORS, ICONS } from '../../../utils';
import BillingInformationForm from './BillingInformationForm';
import CreateAccountForm from './CreateAccountForm';
import EmailVerificationForm from './EmailVerificationForm';
import IdentityInformationForm from './IdentityInformationForm';
import PhoneNumberVerificationForm from './PhoneNumberVerificationForm';
import PricingPlanForm from './pricing-plan/PricingPlanForm';

export default function RegisterUserStepper() {
  const STEPS = [
    'Create Account',
    'Identity Information',
    'Choose Plan',
    'Billing Information',
  ];

  enum VerificationRequired {
    EMAIL = 'EMAIL',
    PHONE_NUMBER = 'PHONE_NUMBER',
    NONE = 'NONE',
  }

  const { isAuthenticated, userData } = useAuth();
  const location = useLocation();
  const [activeStep, setActiveStep] = useState(1);
  const [verificationStep, setVerificationStep] =
    useState<VerificationRequired>(VerificationRequired.EMAIL);
  useEffect(() => {
    const result = new URLSearchParams(location.search).get('result');

    if (!isAuthenticated) {
      setVerificationStep(VerificationRequired.NONE);
      setActiveStep(0);
    } else if (!userData?.isEmailVerified) {
      setVerificationStep(VerificationRequired.EMAIL);
      setActiveStep(0);
    } else if (isAuthenticated && !userData?.isProfileCompleted) {
      setVerificationStep(VerificationRequired.NONE);
      setActiveStep(1);
    } else if (
      isAuthenticated &&
      userData?.isProfileCompleted &&
      !userData?.isPhoneNumberVerified
    ) {
      setVerificationStep(VerificationRequired.PHONE_NUMBER);
      setActiveStep(1);
    } else if (
      isAuthenticated &&
      !userData?.isPlanSelected &&
      result !== 'success'
    ) {
      setVerificationStep(VerificationRequired.NONE);
      setActiveStep(2);
    } else {
      setVerificationStep(VerificationRequired.NONE);
      setActiveStep(3);
    }
  }, [isAuthenticated, userData, location.search]);

  const handleBacK = () => {
    if (activeStep === 0 && verificationStep === VerificationRequired.EMAIL) {
      setActiveStep(0);
      setVerificationStep(VerificationRequired.NONE);
      // go back to identity create account page
      // allow edit data
      // maintain same session
    } else if (
      (activeStep === 1 && verificationStep === VerificationRequired.EMAIL) ||
      (activeStep === 1 &&
        verificationStep === VerificationRequired.PHONE_NUMBER)
    ) {
      setActiveStep(1);
      setVerificationStep(VerificationRequired.NONE);
      // go back to identity create account page
      // allow edit data
      // maintain same session
    } else if (
      activeStep === 1 &&
      verificationStep === VerificationRequired.NONE
    ) {
      setActiveStep(0);
    } else if (
      activeStep === 2 &&
      verificationStep === VerificationRequired.NONE
    ) {
      setActiveStep(1);
      setVerificationStep(VerificationRequired.NONE);
      // go back to identity information page
      // allow edit data
    }
  };

  function CustomStepIcon(props: any) {
    const { active, completed, icon } = props;
    let customIcon;
    if (active) {
      customIcon = ICONS.stepStatusProgress;
    } else if (completed) {
      customIcon = ICONS.stepStatusSuccess;
    } else if (!active && !completed && icon === 2) {
      customIcon = ICONS.stepStatus2;
    } else if (!active && !completed && icon === 3) {
      customIcon = ICONS.stepStatus3;
    } else if (!active && !completed && icon === 4) {
      customIcon = ICONS.stepStatus4;
    }
    return <Image source={customIcon} classes='w-10 h-10' {...props} />;
  }

  return (
    <Box
      className={`w-full lg:justify-center flex flex-col !py-[40px]
        ${activeStep === 1 && verificationStep === VerificationRequired.PHONE_NUMBER ? 'lg:min-h-[695px]' : 'lg:min-h-[722px]'}  `}
    >
      <Box>
        <Logo disabledLink />
      </Box>
      <Box className='mt-[56px] relative'>
        <Grid justifyContent='center'>
          <Stepper
            alternativeLabel
            activeStep={activeStep}
            sx={{
              '& .MuiStepLabel-label': {
                typography: 'body2',
              },
              '& .Mui-active': {
                fontWeight: '400 !important',
                color: COLORS.gray500,
              },
              '& .MuiStepLabel-root .Mui-completed': {
                color: (theme) => theme.palette.secondary.main,
              },
              '& .mui-ltr-n7tliy-MuiStep-root': {
                paddingLeft: 0,
                paddingRight: 0,
              },
              '& .MuiStepLabel-horizontal': {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
              },
              '& .MuiStepLabel-alternativeLabel': {
                textAlign: 'initial',
              },
              '@media screen and (max-width: 1024px)': {
                '& .mui-ltr-abcofr-MuiStepLabel-label': {
                  display: 'none !important',
                },
                '& .mui-ltr-l28kri': {
                  display: 'none !important',
                },
                '& .mui-ltr-n7tliy-MuiStep-root': {
                  flex: 'none !important',
                },
                '& .mui-ltr-166ciyp': {
                  flex: 'none !important',
                },
                '& .MuiStepper-horizontal': {
                  justifyContent: 'space-between !important',
                },
              },
              '& .MuiStepConnector-root': {
                left: 'calc(-100% + 16px) !important',
                right: 'calc(100% + 23px) !important',
              },
              '& .MuiStepLabel-label.Mui-completed.MuiStepLabel-alternativeLabel':
                {
                  color: (theme) => theme.palette.grey[500],
                },
              '& .MuiStepLabel-label.Mui-active.MuiStepLabel-alternativeLabel':
                {
                  fontWeight: 'bold',
                },
            }}
            className='!flex !flex-row gap-10'
          >
            {STEPS.map((label) => (
              <Step key={label}>
                {/* eslint-disable-next-line react/jsx-no-bind */}
                <StepLabel StepIconComponent={CustomStepIcon}>
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Grid>
      </Box>
      <Box className='flex mt-[56px] lg:mt-20 flex-1 !ml-[1px]'>
        {activeStep === 0 &&
          (verificationStep === VerificationRequired.EMAIL ? (
            <EmailVerificationForm goBackCallback={handleBacK} />
          ) : (
            <CreateAccountForm />
          ))}
        {activeStep === 1 &&
          (verificationStep === VerificationRequired.PHONE_NUMBER ? (
            <PhoneNumberVerificationForm goBackCallback={handleBacK} />
          ) : (
            <IdentityInformationForm goBackCallback={handleBacK} />
          ))}
        {activeStep === 2 && <PricingPlanForm goBackCallback={handleBacK} />}
        {activeStep === 3 && <BillingInformationForm />}
      </Box>
    </Box>
  );
}
