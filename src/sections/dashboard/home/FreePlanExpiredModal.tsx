import { Box, Button } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { CommonModal, Image, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';
import { ENVIRONMENT } from '../../../config';
import useAuth from '../../../hooks/useAuth';
import { PATH_AUTH, PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { lockLogoIcon } from '../../../utils/icons';
import { endStripeTrialPlan } from '../../../utils/stripe';

const CreditResponseModalPropTypes = {
  visible: PropTypes.bool.isRequired,
  onAction: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  handleModalNext: PropTypes.func.isRequired,
};
type Props = InferProps<typeof CreditResponseModalPropTypes> | AnyObject;

function FreePlanExpiredModal(props: Props) {
  const { visible } = props;
  const navigate = useNavigate();
  const { logout } = useAuth();

  const onClose = async () => {
    await logout();
    navigate(PATH_AUTH.login, { replace: true });
  };

  const handleChangePlan = async () => {
    await endStripeTrialPlan(
      `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.home}`,
    );
  };

  return (
    <CommonModal
      visible={visible}
      title=''
      onClose={() => {}}
      closeIconShow={false}
      className='md:!w-[887px] px-8 !w-[calc(100%-30px)] !max-h-[calc(100%-50px)] md:h-max creditResponseModal'
    >
      <Box className='flex flex-col gap-10 items-center justify-center w-full '>
        <Image source={lockLogoIcon} classes='w-20 h-20' />
        <Box className='flex flex-col gap-4 w-full justify-center items-center'>
          <Text
            title='Your free plan has expired'
            kind='subtitle1'
            classes='!text-semibold !text-center'
          />
          <Text
            title='To continue using our service your need to choose one of the existing plans'
            kind='caption-normal'
            classes='!text-gray-500 !text-center'
          />
        </Box>
        <Box className='flex flex-col gap-4 w-full'>
          <CommonButtonBase
            title='Choose Price Plan'
            kind='red'
            classes='!text-base'
            onAction={handleChangePlan}
          />
          <Button
            className='!text-black !underline underline-offset-2 hover:!bg-transparent !p-0 !mx-0 w-full md:!min-w-fit'
            onClick={() => {
              onClose();
            }}
          >
            Sign out
          </Button>
        </Box>
      </Box>
    </CommonModal>
  );
}

export default FreePlanExpiredModal;
