import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnimPopup } from '../../../components/animate';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';

const HomeHeaderPropTypes = {
  name: PropTypes.string.isRequired,
};
type Props = InferProps<typeof HomeHeaderPropTypes> | AnyObject;

function HomeHeader({ name }: Props) {
  return (
    <Box className='pb-[52px] md:pb-[71px]'>
      <AnimPopup
        width={500}
        height={100}
        classes='!justify-start hidden md:flex'
        delay={1}
      >
        <Box className='flex flex-row items-start'>
          <Text
            classes='!font-bold !text-[40px] md:!text-[50px] !text-white !leading-[65px]'
            title={`Hi ${name}`}
            reduce='50'
          />
          <Image source={IMAGES.hi} classes='w-[50px] ml-2.5 mt-[3px]' />
        </Box>
        <Text
          kind='comment'
          classes='!text-white-70 !mt-[9px]'
          title='Here you can see key information about your finances'
        />
      </AnimPopup>
      <AnimPopup
        width={window.innerWidth}
        height={125}
        classes='!justify-start flex md:hidden'
        delay={1}
      >
        <Box className='flex flex-col px-4 md:px-0'>
          <Box className='flex flex-row items-center z-10'>
            <Text
              classes='!font-bold !text-[40px] md:!text-[50px] !text-white !leading-[65px] whitespace-nowrap'
              title={`Hi ${name}`}
              reduce='50'
            />
            <Image source={IMAGES.hi} classes='w-[40px] ml-2 -mt-2' />
          </Box>
          <Text
            kind='comment'
            classes='!text-white-70 !mt-0 z-10'
            title='Here you can see key information about your finances'
          />
        </Box>
      </AnimPopup>
    </Box>
  );
}

export default HomeHeader;
