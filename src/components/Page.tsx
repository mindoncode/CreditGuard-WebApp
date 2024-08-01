import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import { type ForwardedRef, forwardRef } from 'react';
import React from 'react';
import { Helmet } from 'react-helmet-async';

import { type Any, type AnyObject } from '../types';
import ErrorBoundary from './ErrorBoundary';

const PagePropTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  meta: PropTypes.node,
};

type PageTypes = InferProps<typeof PagePropTypes> | AnyObject;

const Page = forwardRef(
  (
    { children, title = 'AIIDPRO', meta, ...other }: PageTypes,
    ref: ForwardedRef<Any>,
  ) => (
    <ErrorBoundary>
      <Helmet>
        <title>{`${title} | AIIDPRO`}</title>
        {meta}
      </Helmet>
      <Box ref={ref} {...other}>
        {children}
      </Box>
    </ErrorBoundary>
  ),
);

Page.propTypes = PagePropTypes;

export default Page;
