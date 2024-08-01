import { Box, Grid } from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import LoadingScreen from '../../../components/LoadingScreen';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import { getSubscriptionThunk } from '../../../redux/subscription/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { PlanType } from '../../../utils/stripe';

function BillingInformationForm({ subscription, getSubscription }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const { updatePlan } = useAuth();

  useEffect(() => {
    const result = new URLSearchParams(location.search).get('result');

    switch (subscription.status) {
      case 'idle':
        if (result === 'success') {
          getSubscription();
        }
        break;
      case 'loading':
        break;
      case 'succeeded':
        updatePlan('true');
        if (subscription.data.planType === PlanType.GENERAL) {
          navigate(PATH_DASHBOARD.general.secretQuestions);
        } else {
          navigate(PATH_DASHBOARD.general.importCreditReport);
        }
        break;
      case 'failed':
        navigate(location.pathname);
        toast.error('Please select a plan');
        break;
      default:
    }
  }, [subscription]);

  return (
    <Box>
      <Grid sx={{ flexGrow: 1 }} container spacing={2}>
        <Grid>
          <LoadingScreen isFullScreen={false} />
        </Grid>
      </Grid>
    </Box>
  );
}

const propTypes = {
  subscription: PropTypes.exact({
    data: PropTypes.any, // TODO: update this to an object
    status: PropTypes.string,
    error: PropTypes.string,
  }).isRequired,
  getSubscription: PropTypes.func.isRequired,
};
type Props = InferProps<typeof propTypes>;
BillingInformationForm.propTypes = propTypes;

export default connect(({ subscription }) => ({ subscription }), {
  getSubscription: getSubscriptionThunk,
})(BillingInformationForm);
