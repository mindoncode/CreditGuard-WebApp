import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { Outlet, useLocation } from 'react-router-dom';

import PreparingLoading from '../../components/PreparingLoading';
import useResponsive from '../../hooks/useResponsive';
import { getAddressThunk } from '../../redux/address/thunk';
import { getReportThunk } from '../../redux/report/thunk';
import { getSubscriptionThunk } from '../../redux/subscription/thunk';
import { getUserThunk } from '../../redux/user/thunk';
import { PATH_DASHBOARD } from '../../routes/paths';
import FreePlanExpiredModal from '../../sections/dashboard/home/FreePlanExpiredModal';
import { HEADER } from '../../utils/config';
import Splash from '../SplashScreen';
import Footer from './Footer';
import DashboardHeader from './header';
import DashboardNavbar from './navbar';

const MainStyle = styled('main')(({ theme }) => ({
  flexGrow: 1,
  paddingTop: HEADER.MOBILE_HEIGHT,
  [theme.breakpoints.up('lg')]: {
    paddingTop: HEADER.DESKTOP_HEIGHT,
  },
}));

function DashboardLayout({
  getUser,
  getAddress,
  getReport,
  getSubscription,
  report,
  subscription,
}: any) {
  const isDesktop = useResponsive('up', 'lg');
  const [splashLoading, onSplashLoading] = useState(true);
  const [reportLoading, onReportLoading] = useState(true);
  const location = useLocation();
  const [width, setWidth] = useState(window.innerWidth);
  const [fullScreen, setFullScreen] = useState(false);
  const [open, setOpen] = useState(false);
  const [expiredModal, setExpiredModal] = useState<boolean>(false);

  useEffect(() => {
    getUser();
    getAddress();
    getReport();
    getSubscription();
    setTimeout(() => {
      onSplashLoading(false);
    }, 6000);
  }, []);

  useEffect(() => {
    let interval: any;
    if (!splashLoading && reportLoading) {
      interval = setInterval(() => {
        getReport();
      }, 30000);
    } else if (interval) clearInterval(interval);
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [splashLoading, reportLoading]);

  useEffect(() => {
    if (
      !['loading', 'idle'].includes(subscription.status) &&
      !subscription.data
    ) {
      setExpiredModal(true);
    }
  }, [subscription]);

  useEffect(() => {
    if (report.status === 'succeeded' && report.data) {
      onReportLoading(false);
    }
  }, [report, subscription]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const getHeight = () => {
    if (location.pathname.includes('shield-info')) {
      return isDesktop ? 505 : 669;
    }
    return 440;
  };

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (width >= 768) {
      setFullScreen(true);
    } else {
      setFullScreen(false);
    }
  }, [width]);

  if (splashLoading) {
    return <Splash />;
  }

  return (
    <Box>
      <DashboardHeader onOpenSidebar={() => setOpen(true)} />

      <DashboardNavbar
        isOpenSidebar={open}
        onCloseSidebar={() => setOpen(false)}
      />

      <MainStyle>
        <Box className='text-base flex justify-center !h-[calc(100vh-105px)]'>
          <Box
            sx={{
              fontSize: '16px',
              height: getHeight(),
              mt: '-105px',
              width: '100%',
              position: 'absolute',
              backgroundColor: (theme) => theme.palette.grey[900],
              backgroundImage: isDesktop
                ? `url(/images/hero-background.svg)`
                : 'none',
              backgroundPosition: 'right',
              backgroundRepeat: 'no-repeat',
            }}
          />
          <Box className='pt-24 px-0 md:px-5 z-10 w-full flex flex-col justify-between'>
            {expiredModal || reportLoading ? (
              <Box>
                <Box sx={{ height: '100%' }} />
                {reportLoading ? (
                  <PreparingLoading />
                ) : (
                  <FreePlanExpiredModal visible={expiredModal} />
                )}
              </Box>
            ) : (
              <Outlet />
            )}
            {location.pathname.includes(PATH_DASHBOARD.general.advisorOrigin) &&
            !fullScreen ? (
              ''
            ) : (
              <Footer />
            )}
          </Box>
        </Box>
      </MainStyle>
    </Box>
  );
}

const propTypes = {
  user: PropTypes.exact({
    data: PropTypes.any,
    status: PropTypes.string,
    error: PropTypes.string,
  }),
  report: PropTypes.exact({
    data: PropTypes.any,
    status: PropTypes.string,
    error: PropTypes.string,
  }),
  subscription: PropTypes.exact({
    data: PropTypes.any,
    status: PropTypes.string,
    error: PropTypes.string,
  }),
};

DashboardLayout.propTypes = propTypes;

export default connect(
  ({ user, report, subscription }) => ({
    user,
    report,
    subscription,
  }),
  {
    getUser: getUserThunk,
    getAddress: getAddressThunk,
    getReport: getReportThunk,
    getSubscription: getSubscriptionThunk,
  },
)(DashboardLayout);
