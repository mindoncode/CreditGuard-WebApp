import { Box, Checkbox } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import { ICONS } from '../utils';
import Image from './Image';
import Text from './Text';

const RoundedCheckboxPropTypes = {
  title: PropTypes.string.isRequired,
};
type Props = InferProps<typeof RoundedCheckboxPropTypes> | AnyObject;

function RoundedCheckbox(props: Props) {
  const { title } = props;

  return (
    <Box className='flex flex-row items-center gap-2'>
      <Checkbox
        icon={<Image source={ICONS.unchecked} classes='w-6 h-6' />}
        checkedIcon={<Image source={ICONS.check} classes='w-6 h-6' />}
        className='w-max'
      />
      <Text classes='text-sm font-medium' title={title} />
    </Box>
  );
}

export default RoundedCheckbox;
