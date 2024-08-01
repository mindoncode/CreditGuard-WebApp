import { Button } from '@mui/base';
import { Box } from '@mui/material';
import React from 'react';

import { IMAGES } from '../utils';
import CardWithContainer from './CardWithContainer';
import Image from './Image';
import Text from './Text';

export type Props = {
  value: string;
  title: string;
  onAction: () => void;
};

function CreditSummaryCard(props: Props) {
  const { value, title, onAction } = props;

  return (
    <CardWithContainer
      bg='dark'
      classes='w-full justify-between w-60 h-60 min-w-[240px]'
    >
      <Image classes='absolute top-0 left-0' source={IMAGES.frame} />
      <Box className='flex flex-col -mt-1 gap-1'>
        <Text
          classes='!text-[50px] !text-green-500 !font-medium'
          title={value}
          reduce='50'
        />
        <Text classes='text-base text-white font-' title={title} />
      </Box>
      <Button
        className='rounded-2xl h-12 w-full flex max-w items-center justify-center text-sm text-[#B0B0B0] bg-gray-850 hover:bg-gray-800'
        onClick={() => onAction()}
      >
        Actions
      </Button>
    </CardWithContainer>
  );
}

export default CreditSummaryCard;
