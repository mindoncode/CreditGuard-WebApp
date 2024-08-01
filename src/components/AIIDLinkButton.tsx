import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import Text from './Text';

const LinkButtonPropTypes = {
  link: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  active: PropTypes.bool.isRequired,
};
type Props = InferProps<typeof LinkButtonPropTypes> | AnyObject;

function AIIDLinkButton(props: Props) {
  const { active, text } = props;
  return (
    <Box
      // <Link
      // to={link}
      className={`
         flex justify-center items-center !no-underline cursor-pointer  !bg-transparent h-full  !font-normal !text-sm 
        ${active ? 'border-b-2 border-error' : '!text-[#FFFFFFD0] '}
      `}
    >
      <Text
        classes={`!font-normal !text-sm !text-gray-500 hover:!text-red-500 ${active ? '' : ''}`}
        title={text}
        reduce='xs'
      />
      {/* </Link> */}
    </Box>
  );
}

export default AIIDLinkButton;
