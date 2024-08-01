import { Button } from '@mui/base';
import { Box } from '@mui/material';
import React from 'react';

import { Image, Text } from '../../../../components';
import { ICONS } from '../../../../utils';
import { TDetailTabContainerProps, TItemCardContainerProps } from './types';

export function ItemCardContainer(props: TItemCardContainerProps) {
  const { active, onClick, className, children } = props;
  return (
    <Box
      className={`
      border rounded-lg h-full 
      ${active ? 'border-green-500' : 'border-gray-100'} 
      ${className}
    `}
      onClick={() => onClick?.()}
    >
      {children}
    </Box>
  );
}

export function DetailTabContainer(props: TDetailTabContainerProps) {
  const { title, onClose, children } = props;
  return (
    <Box className='flex flex-col bg-gray-50 rounded-3xl !px-4 !py-8 md:!p-8'>
      <Box className='flex justify-between pb-8 mb-8 border-b border-gray-100'>
        <Text
          classes='!text-2xl !text-gray-800 !font-semibold !leading-[34px]'
          title={title}
        />
        <Button
          className='w-fit !text-base text-gray-900 font-medium flex items-center'
          onClick={() => onClose?.()}
        >
          <Image classes='w-8 h-8' source={ICONS.btnClose} />
        </Button>
      </Box>
      <Button
        className='w-fit !mb-4 !text-base text-gray-900 font-medium flex items-center z-10'
        onClick={() => onClose?.()}
      >
        <Image classes='w-6 h-6' source={ICONS.btnLeftSmall} />
        <Text classes='!ml-2 !text-sm text-gray-500' title='Go back' />
      </Button>
      {children}
    </Box>
  );
}
