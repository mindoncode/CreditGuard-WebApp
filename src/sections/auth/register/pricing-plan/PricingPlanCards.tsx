import {
  Box,
  Card,
  Checkbox,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../../components';
import SubText from '../../../../components/SubText';
import { AnyObject } from '../../../../types';
import { ICONS } from '../../../../utils';
import { PlanType } from '../../../../utils/stripe';

function PricingPlanCards({
  option,
  selected,
  planType,
  onClick,
}: Props | AnyObject) {
  const theme: any = useTheme();
  return (
    <Card
      sx={{
        cursor: 'pointer',
        bgcolor: selected ? 'grey.900' : 'grey.MID',
        '& .MuiCard-root': { height: '100%' },
      }}
      className={`!p-8 ${planType === PlanType.GENERAL ? '!min-h-[659px]' : '!min-h-[501px]'}`}
      onClick={onClick}
    >
      <Stack spacing={2}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
            className='flex flex-row gap-4'
          >
            <Image source={option?.icon} classes='w-8 h-8' />
            <Text
              title={option?.label}
              classes='!text-[#D7D7DA] !font-normal !text-lg'
            />
          </Box>
          <Checkbox
            icon={
              <Image source={ICONS.radioButtonUnCheckIcon} classes='w-6 h-6' />
            }
            checkedIcon={
              <Image source={ICONS.radioButtonCheckIcon} classes='w-6 h-6' />
            }
            checked={selected}
            className='!p-0'
            color='success'
          />
        </Box>
        <Typography className='text-white !text-[48px] !mt-2 !font-medium break-all !leading-[59.52px] !tracking-[0.04px]'>
          {option?.price}
          <SubText
            title=' /month'
            kind='caption'
            classes='!inline !font-normal text-[#868891] !pb-1'
          />
        </Typography>

        {option?.previousFeature?.text && (
          <Box
            sx={{
              bgcolor: selected ? '#2A2A2A' : '#494C5A',
            }}
            className={`!mt-6 px-6 rounded-2xl flex-col  ${option?.previousFeature?.heading ? '!py-4' : '!py-2'} flex  `}
          >
            {option?.previousFeature?.heading && (
              <Typography
                variant='subtitle1'
                sx={{ color: theme.palette.grey[0] }}
              >
                {option?.previousFeature?.heading}
              </Typography>
            )}
            <Typography sx={{ color: theme.palette.grey[200] }}>
              {option?.previousFeature?.text}
            </Typography>
          </Box>
        )}
        <Box
          className={`flex flex-col gap-4 !mt-6 ${option?.previousFeature?.text && '!mt-8'}`}
        >
          {option?.feature?.map((text: any, index: number) => (
            <Box className='flex flex-row gap-2' key={`${`key${index}`}`}>
              <Image source={ICONS.dotIcon} classes='w-6 h-6' />
              {planType === PlanType.GENERAL ? (
                <Text
                  title={`${text?.heading} ${text?.context}`}
                  kind='comment'
                  classes='!text-[#C2C3C8]'
                />
              ) : (
                <Box className='flex flex-col'>
                  <Text
                    title={text?.heading}
                    kind='comment'
                    classes='!text-white !font-semibold'
                  />
                  <Text
                    title={text?.context}
                    kind='comment'
                    classes='!text-[#C2C3C8]'
                  />
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </Stack>
    </Card>
  );
}
const propTypes = {
  option: PropTypes.shape({
    name: PropTypes.string.isRequired,
    priceId: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    recommended: PropTypes.bool.isRequired,
    icon: PropTypes.element.isRequired,
    price: PropTypes.string.isRequired,
    feature: PropTypes.arrayOf(
      PropTypes.shape({
        heading: PropTypes.string.isRequired,
        context: PropTypes.string.isRequired,
      }),
    ).isRequired,
    previousFeature: PropTypes.shape({
      heading: PropTypes.string,
      text: PropTypes.string,
    }).isRequired,
  }).isRequired,
  selected: PropTypes.bool.isRequired,
  planType: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
};
type Props = InferProps<typeof propTypes>;
PricingPlanCards.propTypes = propTypes;

export default PricingPlanCards;
