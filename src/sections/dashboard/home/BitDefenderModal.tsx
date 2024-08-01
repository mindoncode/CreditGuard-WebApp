import { Box, Button } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { CommonButton, CommonModal, Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';

const CreditResponseModalPropTypes = {
  visible: PropTypes.bool.isRequired,
  onAction: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
  handleModalNext: PropTypes.func.isRequired,
};
type Props = InferProps<typeof CreditResponseModalPropTypes> | AnyObject;

function BitDefenderModal(props: Props) {
  const { onClose, visible, handleModalNext } = props;

  const AutomaticRenewals = [
    'Please note, a prorated charge of $1.73 will be processed today. Your monthly membership fee will adjust to $34.99.',
    'Automatically renews at $34.99 /month on Jun 20, 2024',
    'You will be charged this amount every month until you cancel your membership',
    'You can cancel any time in accordance with the cancellation policy, but there are no refunds.',
  ];

  return (
    <CommonModal
      visible={visible}
      title='Order Summary'
      onClose={onClose}
      className='md:!w-[887px] md:!px-8 !w-[calc(100%-30px)] !max-h-[calc(100%-50px)] md:h-max !px-4 creditResponseModal'
    >
      <Box className='flex flex-col gap-6  mt-8 '>
        <Box className='flex flex-col px-4 py-8 md:p-8 gap-8 md:gap-6 rounded-3xl border border-gray-100'>
          <Box className='flex flex-col md:flex-row justify-between gap-4 md:gap-0'>
            <Box className='flex flex-row gap-4 items-start md:items-center'>
              <Image source={ICONS.bitDefenderShield} classes='w-8 h-8' />
              <Box className='flex flex-col gap-4'>
                <Text
                  title='Bitdefender Total Security with Premium VPN - 5 devices'
                  kind='caption'
                  classes='!text-gray-800'
                />
                <Text
                  title='$2.00 /month'
                  kind='caption'
                  classes='flex md:hidden !text-green-500'
                />
              </Box>
            </Box>
            <Text
              title='$2.00 /month'
              kind='caption'
              classes='hidden md:flex !text-green-500'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Automatic Renewal:'
              kind='comment'
              classes='!font-semibold !text-gray-900'
            />
            <Box className='flex flex-col gap-4'>
              {AutomaticRenewals.map((item, index) => (
                <Box key={`${`key${index}`}`} className='flex flex-row gap-2'>
                  <Box className='flex w-6 h-6 !items-center !justify-center'>
                    <Box className='rounded-full w-[12px] h-[12px] !bg-green-500' />
                  </Box>
                  <Text
                    title={item}
                    kind='comment'
                    classes='!text-gray-500 flex-1'
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
        <Box className='flex flex-col-reverse md:flex-row justify-between gap-3 md:gap-0'>
          <Button
            className='!text-black !underline underline-offset-2 hover:!bg-transparent !px-0 !mx-0 md:!w-fit !h-fit'
            onClick={onClose}
          >
            Back
          </Button>
          <CommonButton
            classes=' md:!w-[207px] !min-h-[56px] !text-base font-normal'
            title='Next'
            kind='red'
            onAction={handleModalNext}
          />
        </Box>
      </Box>
    </CommonModal>
  );
}

export default BitDefenderModal;
