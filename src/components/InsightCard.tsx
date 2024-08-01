import { Button } from '@mui/base';
import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import { ICONS, IMAGES } from '../utils';
import CardWithContainer from './CardWithContainer';
import Image from './Image';
import Text from './Text';

const InsightCardPropTypes = {
  title: PropTypes.string.isRequired,
  onAction: PropTypes.func.isRequired,
};
type Props = InferProps<typeof InsightCardPropTypes> | AnyObject;

function InsightCard(props: Props) {
  const { title, onAction } = props;

  return (
    <CardWithContainer
      bg='dark'
      classes=' justify-between w-[225px] min-h-[353px] md:min-h-[353px] !px-8 md:!px-8'
    >
      <Image classes='absolute top-0 left-0' source={IMAGES.frame} />
      <Box className='flex flex-col gap-2'>
        <Image source={ICONS.sparkleGreenIcon} classes='w-6 h-6' />
        <Text classes='text-base text-white' title={title} />
      </Box>
      <Button
        className='rounded-2xl h-12 w-full flex max-w items-center justify-center text-sm text-[#B0B0B0] bg-gray-850 hover:bg-gray-800'
        onClick={(_) => onAction(title)}
      >
        Use Prompt
      </Button>
    </CardWithContainer>
  );
}

export default InsightCard;
