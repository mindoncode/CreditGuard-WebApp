import { Box, Card } from '@mui/material';
import React from 'react';

import CommonButton from './CommonButton';
import Image from './Image';
import Text from './Text';

export type Props = {
  title: string;
  icon: any;
  width?: number;
  buttonName: string;
  onAction: () => void;
};

function CardPopularPrompt(props: Props) {
  const { title, icon, width = 311, onAction, buttonName } = props;

  return (
    <Card
      variant='outlined'
      className={`!rounded-3xl p-8 flex flex-col relative !border-none !bg-gray-900 !w-[${width}px] !h-[290px]  !justify-between `}
    >
      <Box className='flex flex-col '>
        <Box className='w-20 h-20 !mb-4 !bg-[#383D34] !rounded-3xl flex justify-center items-center'>
          <Image classes='!w-8 !h-8' source={icon} />
        </Box>
        <Text
          title={title}
          classes='!mb-4 !text-white !leading-[24px] !tracking-[0.01px]'
          kind='caption'
        />
      </Box>
      <CommonButton title={buttonName} onAction={onAction} kind='gray850' />
    </Card>
  );
}

export default CardPopularPrompt;
