import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';

const AdvancingCreditPropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof AdvancingCreditPropTypes> | AnyObject;

function AdvancingCredit(props: Props) {
  const { fullScreen } = props;
  return (
    <Box
      className={`flex ${fullScreen ? 'flex-row h-[640px] items-center' : 'flex-col gap-14 pt-[96px] py-[96px]'}   max-w-[1400px] justify-between p-0 relative w-[90%]  `}
    >
      <Box className='flex flex-col items-start md:w-[636px] gap-8 h-min justify-start'>
        <Box className='flex flex-col gap-[10px]'>
          <Box className='flex' data-aos='fade-up' data-aos-delay={200}>
            <Text
              title='Innovative Technology for Unmatched Accuracy'
              kind='subtitle3'
              classes='!text-green-500'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text title='Advancing Your Credit Clarity' kind='xlTitle' />
          </Box>
        </Box>
        <Box className='flex' data-aos='fade-up'>
          <Text
            title='Embrace empowerment with AIIDPRO’s dispute resolution system. Our platform brings clarity and precision to correcting credit inaccuracies, ensuring you navigate the process with confidence and expert support.'
            kind='caption1'
            classes='!text-gray-500 '
          />
        </Box>
      </Box>
      <Box
        className={`${fullScreen ? 'w-[561px]' : 'w-full rounded-3xl md:py-8'} flex  h-full items-center justify-center md:!bg-[#f6f6f6] `}
      >
        <Box className='flex h-[491px] w-[388px] relative items-center justify-center'>
          <Box className='flex w-[362px] h-[452px] md:h-[530px] md:w-[425px] bottom-0 md:-bottom-[44px]  md:-left-[5px] md:-right-8 mt-6 md:mt-0 ml-2 md:ml-0 absolute'>
            <Image source={IMAGES.disputeMan} classes='w-full' />
          </Box>
          <Box
            className='w-20 h-20 absolute left-[61px] sm:left-[85px] top-[30px] md:top-[27px] md:left-[52px] items-center justify-center rounded-full flex !bg-gray-800'
            data-aos='fade-up'
            data-aos-delay={700}
          >
            <Image source={ICONS.disputeLogo} classes='w-20 h-20' />
          </Box>
          <Box
            className='w-[52px] h-[52px] absolute -left-[7px] sm:left-[21px] top-[152px] md:top-[170px] md:-left-1 items-center !bg-gray-800 justify-center rounded-full flex'
            data-aos='fade-up'
            data-aos-delay={500}
          >
            <Image source={ICONS.disputeCheck} classes='w-6 h-6' />
          </Box>
          <Box
            className='w-[147px] h-[133px] absolute rounded-2xl top-[339px] left-[200px] md:top-[349px] md:left-[217px] items-center justify-center flex'
            data-aos='fade-up'
            data-aos-delay={400}
          >
            <Image
              source={IMAGES.disputeCredit}
              classes='w-[147px] h-[133px]'
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default AdvancingCredit;
