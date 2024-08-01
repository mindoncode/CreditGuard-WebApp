import {
  Box,
  Card,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
} from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import { AnyObject } from 'yup/lib/types';

import { Image, Text } from '../../../../components';
import { ICONS } from '../../../../utils';

const AiDisputeFilterSidebarPropTypes = {
  accountStatusFilterHandler: PropTypes.func.isRequired,
  disputeStatusFilterHandler: PropTypes.func.isRequired,
  appliedFilters: PropTypes.array.isRequired,
};

type Props = InferProps<typeof AiDisputeFilterSidebarPropTypes> | AnyObject;

function AiDisputeFilterSidebar({
  accountStatusFilterHandler,
  disputeStatusFilterHandler,
  appliedFilters = [],
}: Props) {
  const accountStatus = [
    { id: 1, title: 'All', value: 'AllAccounts' },
    { id: 2, title: 'Positive', value: 'Positive' },
    { id: 3, title: 'Negative', value: 'Negative' },
    { id: 4, title: 'Deleted', value: 'Deleted' },
    { id: 5, title: 'Resolved', value: 'Resolved' },
  ];

  const disputeStatus = [
    { id: 1, title: 'All', value: 'AllDisputes' },
    { id: 2, title: 'Suggested', value: 'Suggested' },
    { id: 3, title: 'Created', value: 'Created' },
    { id: 4, title: 'Sent', value: 'Sent' },
    { id: 5, title: 'Completed', value: 'Completed' },
  ];

  return (
    <Card
      variant='outlined'
      className={`!rounded-3xl p-8 flex flex-col relative !border-none !bg-gray-50 w-[300px] md:w-full `}
    >
      <Box>
        <Text title='Account Status' kind='content' classes='!font-semibold' />
        <Box className='flex mt-4'>
          <FormGroup className='gap-4'>
            {accountStatus.map((item) => (
              <FormControlLabel
                key={item.id}
                value={item.value}
                className='!mx-0 gap-2'
                label={
                  <Text
                    classes='text-gray-500 !text-[12px]'
                    title={item.title}
                  />
                }
                control={
                  <Checkbox
                    className='!p-0'
                    onChange={(e) =>
                      accountStatusFilterHandler(e, accountStatus)
                    }
                    checked={appliedFilters.includes(item.value)}
                    icon={
                      <Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />
                    }
                    checkedIcon={
                      <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                    }
                  />
                }
              />
            ))}
          </FormGroup>
        </Box>
      </Box>

      <Divider className='!mt-[17px] !mb-[16.43px]' />

      <Box className=''>
        <Text title='Dispute Status' kind='content' classes='!font-semibold' />
        <Box className='flex mt-4'>
          <FormGroup className='gap-4'>
            {disputeStatus.map((item) => (
              <FormControlLabel
                key={item.id}
                value={item.value}
                className='!mx-0 gap-2'
                label={
                  <Text
                    classes='text-gray-500 !text-[12px]'
                    title={item.title}
                  />
                }
                control={
                  <Checkbox
                    className='!p-0'
                    onChange={(e) =>
                      disputeStatusFilterHandler(e, disputeStatus)
                    }
                    checked={appliedFilters.includes(item.value)}
                    icon={
                      <Image source={ICONS.unCheckBox} classes='!w-6 !h-6' />
                    }
                    checkedIcon={
                      <Image source={ICONS.checkBox} classes='!w-6 !h-6' />
                    }
                  />
                }
              />
            ))}
          </FormGroup>
        </Box>
      </Box>
    </Card>
  );
}

export default AiDisputeFilterSidebar;
