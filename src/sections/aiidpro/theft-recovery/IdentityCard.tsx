import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { Image, Text } from '../../../components';
import { AnyObject } from '../../../types';

const IdentityCardPropTypes = {
  data: PropTypes.any.isRequired,
  bg: PropTypes.string.isRequired,
  iconBg: PropTypes.string.isRequired,
  height: PropTypes.string,
  minWidth: PropTypes.string,
};
type Props = InferProps<typeof IdentityCardPropTypes> | AnyObject;

function IdentityCard(props: Props) {
  const { data, bg, iconBg, height, minWidth } = props;
  return (
    <Box
      data-aos='fade-up'
      className={`w-full p-8 gap-6 flex flex-col ${bg} ${height} rounded-3xl ${minWidth}`}
    >
      <Box
        className={`flex  ${iconBg} rounded-3xl w-20 h-20 items-center justify-center`}
      >
        <Image source={data.icon} classes=' h-8' />
      </Box>
      <Box className='flex flex-col gap-3'>
        <Text
          title={data.title}
          kind='subtitle1'
          classes='!text-white !font-semibold'
        />
        <Text
          title={data.content}
          kind='comment'
          classes='!text-white-70 w-full'
        />
      </Box>
    </Box>
  );
}

export default IdentityCard;
