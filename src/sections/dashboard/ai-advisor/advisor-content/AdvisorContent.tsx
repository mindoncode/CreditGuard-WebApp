import 'swiper/css';
import 'swiper/css/pagination';

import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { AnyObject } from '../../../../types';
import { Plan, PlanType } from '../../../../utils/stripe';
import AdvisorChat from './AdvisorChat';
import AdvisorEntrepreneurs from './AdvisorEntrepreneurs';
import AdvisorFcraEmpowerment from './AdvisorFcraEmpowerment';
import AdvisorFinancialLiteracy from './AdvisorFinancialLiteracy';
import AdvisorIdentifyTheft from './AdvisorIdentifyTheft';
import AdvisorInsights from './AdvisorInsights';
import AdvisorNew from './AdvisorNew';
import AdvisorPrompts from './AdvisorPrompts';
import AdvisorRecovery from './AdvisorRecovery';

const AdvisorContentPropTypes = {
  page: PropTypes.any.isRequired,
  data: PropTypes.any,
  newChat: PropTypes.bool,
  onOpenSidebar: PropTypes.func.isRequired,
  onSendMsg: PropTypes.func.isRequired,
  onChatMsg: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
type Props = InferProps<typeof AdvisorContentPropTypes> | AnyObject;

function AdvisorContent(props: Props) {
  const {
    page,
    data,
    newChat = false,
    onOpenSidebar,
    onSendMsg,
    onChatMsg,
    loading,
  } = props;
  const subscription = useSelector((state: any) => state.subscription.data);
  const [plan] = useState<Plan>(subscription?.planName);
  const [planType] = useState<PlanType>(subscription?.planType);
  const navigate = useNavigate();

  const handlePrompt = async (prompt: string) => {
    navigate('/dashboard/advisor/new', { state: { prompt } });
  };

  return (
    <Box className='flex w-full md:!py-8'>
      {page === 'new' && (
        <AdvisorNew
          newChat={newChat}
          onOpenSidebar={onOpenSidebar}
          onSendMsg={onSendMsg}
          loading={loading}
        />
      )}
      {page === 'prompts' && <AdvisorPrompts onOpenSidebar={onOpenSidebar} />}
      {page === 'chat' && (
        <AdvisorChat
          data={data}
          onOpenSidebar={onOpenSidebar}
          onSendMsg={onChatMsg}
          loading={loading}
        />
      )}
      {page === 'insight' && (
        <AdvisorInsights
          onOpenSidebar={onOpenSidebar}
          onAction={handlePrompt}
        />
      )}
      {page === 'financialLiteracy' && (
        <AdvisorFinancialLiteracy
          onOpenSidebar={onOpenSidebar}
          onAction={handlePrompt}
        />
      )}
      {page === 'entrepreneurs' && (
        <AdvisorEntrepreneurs
          onOpenSidebar={onOpenSidebar}
          onAction={handlePrompt}
        />
      )}
      {page === 'fcra-empowerment' && (
        <AdvisorFcraEmpowerment
          onOpenSidebar={onOpenSidebar}
          enable={plan !== Plan.INSIGHTS && planType !== PlanType.GENERAL}
          onAction={handlePrompt}
        />
      )}
      {page === 'identifyTheft' && (
        <AdvisorIdentifyTheft
          onOpenSidebar={onOpenSidebar}
          enable={plan !== Plan.INSIGHTS && planType !== PlanType.GENERAL}
          onAction={handlePrompt}
        />
      )}
      {page === 'recovery' && (
        <AdvisorRecovery
          onOpenSidebar={onOpenSidebar}
          enable={plan === Plan.FTC_THEFT && planType !== PlanType.GENERAL}
          onAction={handlePrompt}
        />
      )}
    </Box>
  );
}

export default AdvisorContent;
