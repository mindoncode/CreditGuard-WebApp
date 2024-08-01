import { LoadingButton } from '@mui/lab';
import {
  Alert,
  Box,
  Chip,
  Grid,
  RadioGroup,
  Stack,
  styled,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { IconButton, Image, Text } from '../../../../components';
import { FormProvider } from '../../../../components/form';
import { toast } from '../../../../components/NotiStackProvider';
import { ENVIRONMENT } from '../../../../config';
import { PATH_AUTH } from '../../../../routes/paths';
import { Any, AnyObject } from '../../../../types';
import { COLORS, ICONS } from '../../../../utils';
import { howWorksData } from '../../../../utils/data';
import http from '../../../../utils/http';
import { getStripePlan, PlanType, stripePlans } from '../../../../utils/stripe';
import PricingPlanCards from './PricingPlanCards';
import PricingToggleButtonGroup from './PricingToggleButtonGroup';

const CustomAlert = styled(Alert)(({ theme }) => ({
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '24px',
  '& .MuiAlert-icon': {
    color: theme.palette.primary.main,
  },
  '& .MuiAlert-message': {
    color: theme.palette.text.primary,
    fontSize: '16px',
  },
}));

function PricingPlanForm({
  defaultValue,
  goBackCallback,
}: PricingPlanFormProps & { goBackCallback: () => void }): JSX.Element {
  const theme: AnyObject = useTheme();
  const [planType, setPlanType] = useState(PlanType.GENERAL);
  const [open, setOpen] = React.useState(false);
  const methods = useForm({
    defaultValues: {
      plan: defaultValue,
    },
  });
  const onSubmit = async (data: any) => {
    const stripePlan = getStripePlan(data.plan);
    try {
      const response = await http.post('/subscriptions/checkout-session', {
        needsTrial: stripePlan?.trialAvailable,
        priceId: stripePlan?.priceId,
        successUrl: `${ENVIRONMENT.APP_BASE_URL}${PATH_AUTH.register}?result=success`,
        cancelUrl: `${ENVIRONMENT.APP_BASE_URL}${PATH_AUTH.register}?result=failed`,
      });
      window.location.href = response.data.url;
    } catch (error) {
      toast.error('Something went wrong');
    }
    // navigate(PATH_DASHBOARD.general.home);
  };

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = methods;

  // Function to render PricingPlanCards component
  const renderPricingPlanCards = (option: AnyObject) => (
    <Grid
      item
      xs={12}
      lg={planType === PlanType.GENERAL ? 4 : 6}
      key={option.value}
      className='lg:h-full'
    >
      <Controller
        name='plan'
        control={control}
        render={({ field }: Any) => (
          <Box sx={{ position: 'relative' }}>
            {option.recommended && (
              <Chip
                label='Recommended'
                sx={{
                  position: 'absolute',
                  top: -16,
                  left: 32,
                  fontSize: 12,
                  color: COLORS.red50020,
                  bgcolor: COLORS.red500,
                  zIndex: 1,
                  width: 125,
                }}
              />
            )}
            <PricingPlanCards
              option={option}
              planType={planType}
              selected={field.value === option.name}
              onClick={() => {
                field.onChange(option.name);
              }}
            />
          </Box>
        )}
        rules={{ required: true }}
      />
    </Grid>
  );

  return (
    <Box className='w-full'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={4}>
          <Box>
            <Box
              className='flex flex-row gap-2 h-6 w-[130px] rounded-3xl cursor-pointer items-center !mb-1'
              onClick={() => goBackCallback()}
            >
              <Image source={ICONS.leftArrowSmallIcon} classes='w-6 h-6' />
              <Text title='Go back' kind='content' classes='!text-gray-500 ' />
            </Box>
            <Text
              title='Choose Your Plan & Start Your 7-Day Free Trial'
              kind='title'
              classes='!mb-1 !leading-[44.8px] !tracking-[0.03px]'
            />
            <Text
              title="Unlock AIIDPRO's potential with a 7-day free trial of the plan that suits your credit management needs. "
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Experience our attorney-grade dispute resolution system and tailored financial advice with ease.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          <Stack
            direction='row'
            justifyContent='space-between'
            alignItems='end'
            className='!mt-[56px]'
          >
            <PricingToggleButtonGroup type={planType} setType={setPlanType} />
            <Tooltip
              title={
                <Box className='flex relative'>
                  <Box className='flex flex-col !p-8 gap-4 '>
                    {howWorksData.map((item) => (
                      <Box className='flex flex-row gap-[14px]' key={item.id}>
                        <Box className='flex w-6 h-6 items-center justify-center'>
                          <Box className='rounded-full w-[12px] h-[12px] !bg-green-500' />
                        </Box>
                        <Box className='flex flex-col flex-1'>
                          <Text
                            title={`${item.title}:`}
                            kind='comment'
                            classes='!font-semibold !text-black'
                          />
                          <Text
                            title={item.content}
                            kind='comment'
                            classes='!text-gray-500'
                          />
                        </Box>
                      </Box>
                    ))}
                    <IconButton
                      icon={ICONS.popupCloseIcon}
                      classes='w-6 h-6 absolute top-4 right-4'
                      onAction={() => setOpen(false)}
                    />
                  </Box>
                </Box>
              }
              PopperProps={{
                disablePortal: true,
              }}
              open={open}
              placement='left'
              arrow
              componentsProps={{
                tooltip: {
                  sx: {
                    minWidth: 504,
                    bgcolor: COLORS.white,
                    '& .MuiTooltip-arrow': {
                      color: COLORS.white,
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
                className='!hidden lg:!flex flex-row gap-1 cursor-pointer md:!mr-4'
              >
                <Image source={ICONS.infoCircleDark} classes='w-4 h-4' />
                <Box onClick={() => setOpen(true)}>
                  <Text
                    title='How It Works'
                    kind='comment'
                    classes='underline !text-gray-90080 !font-semibold'
                  />
                </Box>
              </Box>
            </Tooltip>
          </Stack>
          {planType === PlanType.AI_ONLY && (
            <CustomAlert
              severity='warning'
              sx={{
                backgroundColor: theme.palette.secondary.lighter,
              }}
              className='!mt-10 h-[56px] !-mb-6'
            >
              The AI-only plans are not available for a Free Trial
            </CustomAlert>
          )}
          <Box className='flex !mt-10 md:!mr-4'>
            <RadioGroup name='plan' defaultValue={defaultValue}>
              <Grid
                container
                direction='row'
                spacing={{ xs: 4, lg: 2 }}
                alignItems='stretch'
              >
                {stripePlans
                  .filter((plan) => plan.type === planType)
                  .map(renderPricingPlanCards)}
              </Grid>
            </RadioGroup>
          </Box>
          {errors.plan && (
            <Typography variant='body2' color='error'>
              Please select a plan
            </Typography>
          )}
        </Stack>
        <Grid
          container
          justifyContent='center'
          alignItems='center'
          alignContent='center'
        >
          <Grid item xs={12} md={12} lg={4} xl={4}>
            <LoadingButton
              fullWidth
              size='large'
              type='submit'
              variant='contained'
              loading={isSubmitting}
              className='!h-[56px] w-full lg:!w-[437px] !mt-10'
            >
              Next
            </LoadingButton>
          </Grid>
        </Grid>
      </FormProvider>
    </Box>
  );
}

const propTypes = {
  defaultValue: PropTypes.string,
};

type PricingPlanFormProps = InferProps<typeof propTypes>;
PricingPlanForm.propTypes = propTypes;

export default PricingPlanForm;
