import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../components';
import { ENVIRONMENT } from '../../../config';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { AnyObject } from '../../../types';
import { IMAGES } from '../../../utils';
import {
  endStripeTrialPlan,
  Plan,
  PlanState,
  updateStripePlan,
} from '../../../utils/stripe';

const UpgradeProtectionPropTypes = {
  classes: PropTypes.string,
};
type Props = InferProps<typeof UpgradeProtectionPropTypes> | AnyObject;

function UpgradeProtection({ classes }: Props) {
  const subscription = useSelector((state: any) => state.subscription.data);
  const [plan] = useState<Plan>(subscription.planName);
  const [planState] = useState<PlanState>(subscription.planState);

  const handleUpdate = async () => {
    if (PlanState.TRIAL === planState) {
      await endStripeTrialPlan(
        `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.home}`,
      );
    } else {
      await updateStripePlan(
        `${ENVIRONMENT.APP_BASE_URL}${PATH_DASHBOARD.general.home}`,
      );
    }
  };

  const getTitle = () => {
    if (plan === Plan.INSIGHTS)
      return 'Facing identity theft? Upgrade to the AI Elite Plan for superior recovery assistance. Our plan outlines clear, actionable steps for a methodical recovery, ensuring your financial safety is restored.';
    if (planState === PlanState.TRIAL)
      return 'From trial exploration to definitive credit clarity, switch to the AI Empower or AI Elite Plan for access to insights across all three bureaus, elevating your credit accuracy.';
    return 'Found discrepancies in your credit report or suspect identity theft? With the AI Empower or AI Elite Plans, gain access to cutting-edge AI Dispute Resolution and AI Theft Recovery, designed to navigate you through recovery with detailed, step-by-step guidance.';
  };

  return (
    <CardWithContainer classes={`pt-[125px] ${classes}`} aos>
      <Image classes='absolute top-0 left-0' source={IMAGES.protection} />
      <Text
        kind='caption'
        classes='!font-bold'
        title='Upgrade your protection'
        reduce='xs'
      />
      <Text
        kind='content'
        classes='text-gray-500 !-mt-0.5'
        title={getTitle()}
      />
      <CommonButton
        title='Upgrade Now'
        classes='!mt-4'
        onAction={() => {
          handleUpdate();
        }}
      />
    </CardWithContainer>
  );
}

export default UpgradeProtection;
