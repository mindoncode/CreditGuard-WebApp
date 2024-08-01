import { Box } from '@mui/material';
import React from 'react';

import BasicTabs from '../../shared/tabs/Tab';
import CreditReportItemForm from './CreditReportItemForm';

export default function CreditReportImportTabs() {
  return (
    <Box>
      <BasicTabs
        children1={<CreditReportItemForm bureau='IdentityIQ' />}
        children2={<CreditReportItemForm bureau='SmartCredit' />}
        children3={<CreditReportItemForm bureau='PrivacyGuard' />}
        heading1='IdentityIQ'
        heading2='Smart Credit'
        heading3='Privacy Guard'
      />
    </Box>
  );
}
