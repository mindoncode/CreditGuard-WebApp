import { Box, Card } from '@mui/material';
import React from 'react';

import CommonButton from './CommonButton';
import Image from './Image';
import Text from './Text';

export type Props = {
  title: string;
  description: string;
  icon: any;
  bg: any;
  buttonName: string;
  onAction: () => void;
};

function CardIdentifyRestoration(props: Props) {
  const { title, description, icon, bg, onAction, buttonName } = props;

  return (
    <Card
      variant='outlined'
      className='!rounded-3xl p-8 flex flex-col relative !border-none !bg-gray-800 lg:w-[300px] h-[354px] md:!w-full'
    >
      {bg && (
        <Image
          source={bg}
          classes='absolute w-[96px] h-[162px] absolute right-0 top-0'
        />
      )}
      <Box className='w-full h-[80px] !mb-4'>
        <Image classes='h-full' source={icon} />
      </Box>
      <Text title={title} classes='!mb-4 !text-white' kind='caption' />
      <Text
        title={description}
        classes='!flex !flex-1 !text-[#AAAAAA]'
        kind='content'
      />
      <CommonButton title={buttonName} onAction={onAction} kind='light' />
    </Card>
  );
}

export default CardIdentifyRestoration;
