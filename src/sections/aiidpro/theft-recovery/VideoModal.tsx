import { Box, Modal } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image } from '../../../components';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';

const CreditResponseModalPropTypes = {
  visible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
type Props = InferProps<typeof CreditResponseModalPropTypes> | AnyObject;

function VideoModal(props: Props) {
  const { onClose, visible } = props;

  return (
    <Modal
      open={visible}
      className=' !flex !items-center !justify-center'
      onClose={onClose}
    >
      <div
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <iframe
          src='https://www.youtube.com/embed/E7wJTI-1dvQ'
          allow='autoplay; encrypted-media'
          allowFullScreen
          title='video'
          className='w-[calc(100%-20px)] md:w-[calc(100%-250px)] h-[calc(100%-600px)] md:h-[calc(100%-200px)] rounded-2xl'
        />
        <Box
          className='flex cursor-pointer absolute right-[10px] md:right-[125px] top-[268px] md:top-[55px]'
          onClick={onClose}
        >
          <Image source={ICONS.menuCloseWhtie} classes='w-[30px] h-[30px]' />
        </Box>
      </div>
    </Modal>
  );
}

export default VideoModal;
