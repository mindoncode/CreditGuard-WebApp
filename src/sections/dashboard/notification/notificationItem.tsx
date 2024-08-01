import { Box } from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React from 'react';

import { IconButton, Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';

const NotificationItemPropTypes = {
  isUnRead: PropTypes.bool,
  description: PropTypes.string,
  type: PropTypes.string,
  handleRemoveNotification: PropTypes.func.isRequired,
};

type NotificationItemTypes =
  | InferProps<typeof NotificationItemPropTypes>
  | AnyObject;

function NotificationItem({ type, description }: NotificationItemTypes) {
  let icon;
  switch (type) {
    case 'score':
      icon = ICONS.creditscoreIcon;
      break;
    case 'report':
      icon = ICONS.presentationPieIcon;
      break;
    case 'dispute':
      icon = ICONS.checkCircleIcon;
      break;
    default:
      icon = '';
  }

  return (
    <Box className='flex flex-row justify-between w-full h-[72px] py-6'>
      <Box className='flex flex-row gap-4 items-center'>
        <Image source={icon} classes='w-6 h-6' />
        <Text title={description} kind='content' classes='!text-black' />
      </Box>
      <IconButton icon={ICONS.closeButton} classes='w-6 h-6' />
    </Box>
  );
}

export default NotificationItem;
