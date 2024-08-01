// components/SvgIconStyle
import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { type AnyObject } from '../types';

const SvgIconStyleProp = {
  src: PropTypes.string.isRequired,
  sx: PropTypes.object,
};
type SvgTypes = InferProps<typeof SvgIconStyleProp> | AnyObject;

export default function SvgIconStyle({ src, sx }: SvgTypes) {
  return (
    <Box
      component='span'
      sx={{
        width: 24,
        height: 24,
        display: 'inline-block',
        bgcolor: 'currentColor',
        mask: `url(${src}) no-repeat center / contain`,
        WebkitMask: `url(${src}) no-repeat center / contain`,
        ...sx,
      }}
    />
  );
}
