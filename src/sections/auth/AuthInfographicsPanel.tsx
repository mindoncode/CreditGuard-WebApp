import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import Logo from '../../components/Logo';
import { type AnyObject } from '../../types';

const AuthInfographicsPanelPropTypes = {
  children: PropTypes.node.isRequired,
  sideImg: PropTypes.node.isRequired,
};

type AuthInfographicsPanelTypes =
  | InferProps<typeof AuthInfographicsPanelPropTypes>
  | AnyObject;

function AuthInfographicsPanel({
  children,
  sideImg,
}: AuthInfographicsPanelTypes) {
  return (
    <Grid container spacing={15} sx={{ p: 8 }}>
      <Grid item xs={12} lg={6}>
        <Box>
          <Logo disabledLink />
        </Box>
        <Box sx={{ pt: 3 }}>{children}</Box>
      </Grid>
      <Grid item xs={0} lg={6} sx={{ pl: '0px !important' }}>
        {sideImg}
      </Grid>
    </Grid>
  );
}

AuthInfographicsPanel.propTypes = AuthInfographicsPanelPropTypes;

export default AuthInfographicsPanel;
