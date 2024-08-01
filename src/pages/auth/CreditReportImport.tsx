import { Box, Container } from '@mui/material';
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { Image, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import { getUserThunk } from '../../redux/user/thunk';
import { PATH_DASHBOARD } from '../../routes/paths';
import CreditReportImportForm from '../../sections/auth/credit-report-import/CreditReportImportForm';
import CreditReportImportTabs from '../../sections/auth/credit-report-import/CreditReportImportTabs';
import { IMAGES } from '../../utils';

function CreditReportImport({ getUser, user }: any) {
  const isMobile = useResponsive('down', 'sm');

  const [state, setState] = React.useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getUser();
  }, []);

  const handleSkip = () => {
    setState(!state);
  };

  useEffect(() => {
    if (user?.data?.bureauCredentials?.length) {
      navigate(PATH_DASHBOARD.general.home);
    }
  }, [user.data]);

  return (
    <Page title='Credit Report Import'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='md:!max-w-[1440px] min-h-screen md:!px-10 !flex !items-center !justify-center'
      >
        <Box className='w-full  flex flex-col xl:flex-row !gap-[56px] xl:!gap-[139px] !py-10 md:!py-[22px] xl:!h-[860px]'>
          <Box className='flex flex-col xl:py-[18px] xl:w-[553px]'>
            <Image source={IMAGES.authLogo} classes='w-[200px] h-[21px]' />
            <Box className='flex flex-col mb-[56px] mt-[56px] md:mt-[72px]'>
              <Text title='Credit Report Import' kind='lgTitle' />
            </Box>
            {!state && <CreditReportImportForm handleSkip={handleSkip} />}
            {state && <CreditReportImportTabs />}
          </Box>
          <Box className='flex flex-col relative !rounded-[35px] bg-gray-900 xl:min-w-[668px] h-[400px] md:h-[700px] xl:h-[780px] items-center mt-4'>
            <Image
              source={IMAGES.creditReportAdv}
              classes=' absolute h-full fit-content !rounded-[35px] '
            />
          </Box>
        </Box>
      </Container>
    </Page>
  );
}

export default connect(
  ({ user }) => ({
    user,
  }),
  {
    getUser: getUserThunk,
  },
)(CreditReportImport);
