import { Box, Card } from '@mui/material';
import React from 'react';

import { ICONS, IMAGES } from '../utils';
import CommonButton from './CommonButton';
import Image from './Image';
import SemiCircleChart from './SemiCircleChart';
import Text from './Text';

export type Props = {
  val: number;
  title: string;
  remarks: string;
  updatedDate: string;
  isOnTrial?: boolean;
  index?: number;
  onAction: () => void;
};

function CardWithChart(props: Props) {
  const { val, title, remarks, updatedDate, isOnTrial, index, onAction } =
    props;

  return (
    <Card
      variant='outlined'
      className='!rounded-3xl py-8 flex flex-col relative !border-none !bg-gray-50 min-w-[300px] w-[312px] h-[425px] md:w-full'
    >
      <Box className='flex flex-row justify-between px-8 -mt-[1px]'>
        <Text title={title} classes='!text-[18px] !font-normal' reduce='0' />
        <Text
          title={`${isOnTrial ? `Updated ${updatedDate}` : ''} `}
          classes='!text-[#B8B8B8] !text-[12px] flex items-center justify-center'
        />
      </Box>
      {isOnTrial ? (
        <Box className='flex flex-1 justify-center flex-col items-center relative mt-0.5'>
          <SemiCircleChart val={val} index={index} remarks={remarks} />
          <Image classes={`absolute w-[175px] `} source={IMAGES.dots} />
        </Box>
      ) : (
        <Box className='flex flex-1 justify-center flex-col items-center relative'>
          <Image classes={` w-[112px] h-[151px] `} source={ICONS.lockIcon} />
        </Box>
      )}
      <Box className='px-8 z-10'>
        <CommonButton
          kind={`${!isOnTrial ? 'dark' : 'light'}`}
          title={`${!isOnTrial ? 'Upgrade Plan' : 'Details'}`}
          onAction={onAction}
        />
      </Box>
    </Card>
  );
}

export default CardWithChart;
