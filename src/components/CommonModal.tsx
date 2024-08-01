import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import { ICONS } from '../utils';
import IconButton from './IconButton';
import Text from './Text';

const CommonModalPropTypes = {
  visible: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  className: PropTypes.bool.isRequired,
  titleClasses: PropTypes.string,
  children: PropTypes.node.isRequired,
  onClose: PropTypes.func.isRequired,
  closeIconShow: PropTypes.bool,
};
type Props = InferProps<typeof CommonModalPropTypes> | AnyObject;

function CommonModal(props: Props) {
  const {
    visible,
    title,
    onClose,
    className,
    titleClasses,
    closeIconShow = true,
    children,
  } = props;

  return (
    <Modal
      open={visible}
      title={title}
      className='flex justify-center items-center'
      onClose={onClose}
    >
      <Box
        className={`py-8 px-8 flex flex-col absolute w-[400px] bg-white !rounded-3xl overflow-auto ${className}`}
      >
        <Box className='flex flex-row justify-between md:items-center'>
          <Text
            title={title}
            classes={` !text-2xl !font-semibold flex-1 ${titleClasses}`}
          />
          {closeIconShow && (
            <IconButton
              icon={ICONS.closeButton}
              iconClasses='w-8 h-8'
              onAction={onClose}
            />
          )}
        </Box>
        <Box className='!flex !flex-1 w-full overflow-y-auto overflow-x-hidden creditResponseModal'>
          {children}
        </Box>
      </Box>
    </Modal>
  );
}

export default CommonModal;
