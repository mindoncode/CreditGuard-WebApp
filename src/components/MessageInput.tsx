import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

import { AnyObject } from '../types';
import { ICONS } from '../utils';
import IconButton from './IconButton';
import Image from './Image';

const MessageInputPropTypes = {
  onSendMsg: PropTypes.func.isRequired,
};
type Props = InferProps<typeof MessageInputPropTypes> | AnyObject;

function MessageInput(props: Props) {
  const { onSendMsg } = props;
  const { state } = useLocation();

  const [msg, setMsg] = useState<string>(state?.prompt || '');
  const handleChatMessage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMsg(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSendMsg(msg);
      setMsg('');
      event.preventDefault();
    }
  };

  return (
    <Box className='flex flex-row w-full h-[56px] bg-gray-50 px-[20px] py-4 rounded-2xl'>
      <Image source={ICONS.paperClipIcon} classes='w-6 h-6 mr-4' />
      <Box className='flex flex-1'>
        <input
          value={msg}
          onChange={handleChatMessage}
          onKeyDown={handleKeyDown}
          placeholder='Type message'
          className=' w-full outline-none !bg-transparent !text-sm'
        />
      </Box>
      <IconButton
        icon={ICONS.sendRightIcon}
        iconClasses='w-6 h-6 ml-2'
        onAction={() => {
          onSendMsg(msg);
          setMsg('');
        }}
      />
    </Box>
  );
}

export default MessageInput;
