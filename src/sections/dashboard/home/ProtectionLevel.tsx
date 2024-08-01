import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useMemo } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../components';
import { getProtectionThunk } from '../../../redux/protection/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';

const ProtectionLevelPropTypes = {
  classes: PropTypes.string,
  protection: PropTypes.oneOfType([PropTypes.object]).isRequired,
  getProtection: PropTypes.func.isRequired,
};
type Props = InferProps<typeof ProtectionLevelPropTypes> | AnyObject;

function ProtectionLevel({ classes = '', protection, getProtection }: Props) {
  const navigate = useNavigate();

  const protectionLevels = [
    {
      id: 1,
      title: 'Identify Your Goals',
      value: 'identify',
      isCompleted: !!protection.data?.goals && !!protection.data?.familyMembers,
    },
    {
      id: 2,
      title: 'Set Up Identify Protection',
      value: 'setup',
      isCompleted:
        !!protection.data?.identityMonitoring &&
        !!protection.data?.fraudProtection &&
        !!protection.data?.malwareAndVpn,
    },
    {
      id: 3,
      title: 'Review Action Plan',
      value: 'review',
      isCompleted: !!protection.data?.actionPlan,
    },
  ];

  useEffect(() => {
    getProtection();
  }, []);

  const protectionLevelProgress = useMemo(() => {
    const progressPercentage = Math.round(
      (protectionLevels.filter((level) => level.isCompleted === true).length /
        protectionLevels.length) *
        100,
    );

    return { percentage: progressPercentage };
  }, [protection]);

  const handleResume = () => {
    navigate(PATH_DASHBOARD.general.protection);
  };

  return (
    <CardWithContainer classes={`!pb-6 ${classes}`} aos>
      <Box className='flex flex-row gap-2'>
        <Text
          classes={
            protectionLevelProgress?.percentage === 100
              ? 'flex justify-center items-center !text-sm !font-bold text-green-500 bg-[#82C4411A] rounded-[34px] px-3.5'
              : 'flex justify-center items-center !text-sm !font-bold text-red-500 bg-[#DC425F1A] rounded-[34px] px-3.5'
          }
          title={`${protectionLevelProgress.percentage}%`}
        />
        <Text
          kind='caption'
          classes='!font-bold mb-[1px]'
          title='Protection Level'
          reduce='0'
        />
      </Box>
      <Text
        kind='content'
        classes='text-gray-500'
        title={
          protectionLevelProgress.percentage === 100
            ? 'Fully Complete'
            : 'It looks like you haven’t finished setting up your protection.'
        }
      />
      {protectionLevelProgress.percentage < 100 && (
        <CommonButton title='Resume' classes='!mt-2' onAction={handleResume} />
      )}
      {protectionLevelProgress.percentage < 100 && (
        <Button className='!underline !text-sm !-mt-1.5 !mb-1 !text-gray-900 !-tracking-[0.2px] !normal-case'>
          Tell us why
        </Button>
      )}
      <Divider className='!border-gray-100' />
      <Box className='flex flex-col mt-[1px]'>
        {protectionLevels.map((item) => (
          <FormControlLabel
            key={item.id}
            value={item.value}
            control={
              <Checkbox
                icon={<Image source={ICONS.unchecked} classes='w-6 h-6' />}
                checkedIcon={<Image source={ICONS.check} classes='w-6 h-6' />}
                className='!-mt-[1px]'
                disabled
                checked={item.isCompleted}
              />
            }
            label={item.title}
            className='!-ml-2 !mt-[1px]'
          />
        ))}
      </Box>
    </CardWithContainer>
  );
}

export default connect(({ protection }) => ({ protection }), {
  getProtection: getProtectionThunk,
})(ProtectionLevel);
