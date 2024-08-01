import { Box, Container } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';

const SectionPropTypes = {
  bg: PropTypes.oneOf(['gray', 'dark', 'white']),
  classes: PropTypes.string,
  containerClasses: PropTypes.string,
  ref: PropTypes.any,
  children: PropTypes.node.isRequired,
};
type Props = InferProps<typeof SectionPropTypes> | AnyObject;

function Section(props: Props) {
  const {
    bg = 'gray',
    classes = '',
    ref = null,
    containerClasses = '',
    children,
  } = props;

  const getBg = () => {
    switch (bg) {
      case 'dark':
        return '!bg-gray-900';
      case 'gray':
        return '!bg-gray-50';
      default:
        return 'bg-white';
    }
  };

  return (
    <Box className={`${getBg()} ${containerClasses}`} ref={ref}>
      <Container className={`!max-w-[1360px] !px-0 !flex flex-col ${classes}`}>
        {children}
      </Container>
    </Box>
  );
}

export default Section;
