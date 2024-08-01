import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../components';
import { toast } from '../../../components/NotiStackProvider';
import { AI_HOST_API } from '../../../config';
import useAuth from '../../../hooks/useAuth';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { IMAGES } from '../../../utils';
import http from '../../../utils/http';

function CreditAdvisor() {
  const { userData } = useAuth();
  const [welcomeMsg, setWelcomeMsg] = useState(
    `I'm your AI Credit Advisor. Designed to empower you with actionable financial insights, I'm your personal guide to a brighter financial future.`,
  );
  const report = useSelector((state: any) => state.report.data);
  const navigate = useNavigate();

  const getWelcomeMessage = async () => {
    try {
      const payload = {
        credit_report_s3_key: report.data.s3Key || '',
        previous_welcome_message: 'Hi',
      };
      const response = await http.post('/getWelcomeMessage', payload, {
        baseURL: AI_HOST_API.BASE_URL,
      });
      setWelcomeMsg(response.data);
    } catch (error: any) {
      toast.error(error?.detail || 'Error !!!');
    }
  };

  useEffect(() => {
    getWelcomeMessage();
  }, []);

  return (
    <CardWithContainer bg='dark' classes='pt-64 md:pt-52' aos>
      0
      <Image classes='absolute -ml-8 top-0 z-0' source={IMAGES.help} />
      <Text
        kind='caption'
        classes='!font-medium text-white z-10'
        title={`Do you need help, ${userData?.firstName}? 😃`}
        reduce='xs'
      />
      <Text
        kind='content'
        classes='text-[#FFFFFFB0] z-10'
        title={welcomeMsg}
        reduce='xs'
      />
      <CommonButton
        kind='light'
        title='Start'
        classes='!mt-3.5 z-10'
        onAction={() => {
          navigate(PATH_DASHBOARD.general.advisor);
        }}
      />
    </CardWithContainer>
  );
}

export default CreditAdvisor;
