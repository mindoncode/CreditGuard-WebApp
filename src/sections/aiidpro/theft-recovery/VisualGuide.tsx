import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS, IMAGES } from '../../../utils';
import VideoModal from './VideoModal';

const VisualGuidePropTypes = {
  fullScreen: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof VisualGuidePropTypes> | AnyObject;

function VisualGuide(props: Props) {
  const { fullScreen } = props;
  const [visible, setVisible] = useState(false);

  const onPlay = () => {
    setVisible(true);
  };

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <Box className=' w-full flex justify-center !bg-[#f6f6f6]'>
      <Box
        className={` ${fullScreen ? 'max-w-[1440px]' : ''} flex flex-col py-14 md:!py-[140px] mx-4 md:px-0 items-center justify-center gap-14`}
      >
        <Box className='flex flex-col gap-2 mx-4 md:mx-0 md:w-[658px]'>
          <Box data-aos='fade-up'>
            <Text
              title='A Visual Guide to Regaining Control'
              kind='subtitle4'
              classes='!text-green-500 !text-center'
            />
          </Box>
          <Box data-aos='fade-up'>
            <Text
              title='Navigating Your Identity Recovery Journey'
              kind='lgTitle'
              classes='!text-center'
            />
          </Box>
        </Box>
        <Box
          className='flex w-full sm:w-[650px] md:w-[750px] lg:w-[848px] rounded-3xl lg:h-[464px] relative justify-center items-center cursor-pointer hover:!bg-black'
          data-aos='fade-up'
          onClick={onPlay}
        >
          <Image
            source={IMAGES.video}
            classes='w-full h-full z-0 hover:!opacity-60'
          />
          <Image source={ICONS.play} classes='w-20 h-20 absolute' />
        </Box>
      </Box>
      <VideoModal visible={visible} onClose={handleClose} />
    </Box>
  );
}

export default VisualGuide;
