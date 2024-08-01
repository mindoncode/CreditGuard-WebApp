import { Box, Container, Grid } from '@mui/material';
import { format, parseISO } from 'date-fns';
import numeral from 'numeral';
import PropTypes from 'prop-types';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { connect, useSelector } from 'react-redux';

// import { useLocation } from 'react-router-dom';
import Page from '../../components/Page';
import useAuth from '../../hooks/useAuth';
import useResponsive from '../../hooks/useResponsive';
import AIDisputeResolutions from '../../sections/dashboard/home/AIDisputeResolutions';
import BitDefender from '../../sections/dashboard/home/BitDefender';
import BitDefenderModal from '../../sections/dashboard/home/BitDefenderModal';
import CreditAdvisor from '../../sections/dashboard/home/CreditAdvisor';
import CreditScores from '../../sections/dashboard/home/CreditScores';
import CreditSummary from '../../sections/dashboard/home/CreditSummary';
import HomeHeader from '../../sections/dashboard/home/Header';
import IdentityRestoration from '../../sections/dashboard/home/IdentityRestoration';
import ProtectionLevel from '../../sections/dashboard/home/ProtectionLevel';
import RequiredDocuments from '../../sections/dashboard/home/RequiredDocuments';
import ScoreTracker from '../../sections/dashboard/home/ScoreTracker';
import UpgradeProtection from '../../sections/dashboard/home/UpgradeProtection';
import { AnyObject } from '../../types';
import { groupAccounts } from '../../utils';
import { CreditSummaries, IdentifyResotrationDatas } from '../../utils/data';
import { Plan, PlanState } from '../../utils/stripe';

function Home({ report, user }: any) {
  // const location = useLocation();
  const { userData } = useAuth();
  const donutRef = useRef<any>(null);
  const scoreRef = useRef<any>(null);
  const identifyRef = useRef<any>(null);
  const creditSummaryRef = useRef<any>(null);
  const isMobile = useResponsive('down', 'sm');
  const isMD = useResponsive('up', 'md');
  const isLG = useResponsive('up', 'lg');

  const subscription = useSelector((state: any) => state.subscription.data);
  const [mounted, setMounted] = useState<boolean>(false);
  const [plan] = useState<Plan>(subscription.planName);
  const [planState] = useState<PlanState>(subscription.planState);
  const [visibleDonut, setVisibleDonut] = useState<boolean>(false);
  const [visibleScore, setVisibleScore] = useState<boolean>(false);
  const [bitdefenderActive, setBitdefenderActive] = useState<boolean>(false);
  const [bitDefenderTitle, setBitDefenderTitle] = useState('');
  const [bitDefenderBtnTitle, setBitDefenderBtnTitle] = useState('');
  const [showBitDefenderModalShow, setShowBitDefenderModalShow] =
    useState<boolean>(false);
  const [visibleIdentity, setVisibleIdentity] = useState<boolean>(false);
  const [visibleCreditSummary, setVisibleCreditSummary] =
    useState<boolean>(false);

  const [scrollPosition, setScrollPosition] = useState(0);
  const handleScroll = () => {
    const position = window.scrollY;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (mounted) return;
    setMounted(true);
  }, []);

  const [reportData, setReportData] = React.useState({
    date: '',
  });
  const [creditScoreData, setCreditScoreData] = React.useState<AnyObject>({
    transUnion: {},
    experian: {},
    equifax: {},
  });
  const [creditSummaryData, setCreditSummaryData] = React.useState<AnyObject[]>(
    [],
  );

  useMemo(() => {
    if (report.data?.data) {
      const bureaus = [
        { name: 'TransUnion', key: 'transUnion' },
        { name: 'Experian', key: 'experian' },
        { name: 'Equifax', key: 'equifax' },
      ];

      const getBureausValue = (_data: any, value: any, fallbackValue?: any) =>
        bureaus.reduce((acc: any, bureau) => {
          const item = _data?.find((i: any) => i.bureau === bureau.name);
          acc[bureau.key] = item ? value(item) : fallbackValue;
          return acc;
        }, {});

      setReportData({
        date: format(parseISO(report.data?.data?.date), 'dd/MM/yyyy'),
      });

      setCreditScoreData(
        getBureausValue(report?.data?.scores, (data: any) => data),
      );

      setCreditSummaryData(
        [
          {
            title: 'Total Accounts',
            data: (_data: any) => `${_data.totalAccounts}`,
          },
          {
            title: 'Open Accounts',
            data: (_data: any) => `${_data.openAccounts}`,
          },
          {
            title: 'Closed Accounts',
            data: (_data: any) => `${_data.closedAccounts}`,
          },
          {
            title: 'Delinquent',
            data: (_data: any) => `${_data.delinquentAccounts}`,
          },
          {
            title: 'Derogatory',
            data: (_data: any) => `${_data.derogatoryAccounts}`,
          },
          {
            title: 'Collection',
            data: (_data: any) => `${_data.collection}`,
          },
          {
            title: 'Balances',
            data: (_data: any) => numeral(_data.balance).format('$0,0.00'),
          },
          {
            title: 'Payments',
            data: (_data: any) => numeral(_data.payments).format('$0,0.00'),
          },
          {
            title: 'Public Records',
            data: (_data: any) => `${_data.publicRecords}`,
          },
          {
            title: 'Inquiries(2 years)',
            data: (_data: any) => `${_data.inquiries}`,
          },
        ].map((_data, indux) => ({
          id: indux,
          option: _data.title,
          data: getBureausValue(report?.data?.summary, _data.data),
        })),
      );
    }
  }, [report.data]);

  useEffect(() => {
    if (
      donutRef.current &&
      scrollPosition > donutRef.current.offsetTop - window.innerHeight + 200
    ) {
      setVisibleDonut(true);
    }
    if (
      scoreRef.current &&
      scrollPosition > scoreRef.current.offsetTop - window.innerHeight + 200
    ) {
      setVisibleScore(true);
    }
    if (
      identifyRef.current &&
      scrollPosition > identifyRef.current.offsetTop - window.innerHeight + 100
    ) {
      setVisibleIdentity(true);
    }
    if (
      creditSummaryRef.current &&
      scrollPosition >
        creditSummaryRef.current.offsetTop - window.innerHeight + 100
    ) {
      setVisibleCreditSummary(true);
    }
  }, [scrollPosition]);

  const handleBitDefender = () => {
    if (plan !== Plan.CREDIT_MONITORING) {
      window.open(
        'https://login.bitdefender.com/central/login.html?lang=en_US',
        '_blank',
      );
    } else if (plan === Plan.CREDIT_MONITORING && bitdefenderActive) {
      window.open(
        'https://login.bitdefender.com/central/login.html?lang=en_US',
        '_blank',
      );
    } else {
      setShowBitDefenderModalShow(true);
    }
  };

  const handleClose = () => {
    setShowBitDefenderModalShow(false);
  };
  useEffect(() => {
    if (plan === Plan.INSIGHTS || plan === Plan.FTC_THEFT) {
      setBitDefenderTitle(
        'Access and manage antivirus protection for your devices by clicking below.',
      );
      setBitDefenderBtnTitle('Access Portal');
    } else if (planState === PlanState.TRIAL) {
      setBitDefenderTitle(`Access and manage antivirus protection for your devices by clicking below.
      Included in AI Empower and AI Elite plans, and available as an upgrade
      to the AI Insight plan.`);
      setBitDefenderBtnTitle('Access Portal');
    } else if (plan === Plan.CREDIT_MONITORING) {
      setBitDefenderTitle(
        'Upgrade Now for Enhanced Identity Theft and Credit Monitoring Benefits!',
      );
      setBitDefenderBtnTitle('Add to my plan');
    }
  }, [plan]);

  const handleModalNext = () => {
    setBitDefenderTitle(
      'Access and manage antivirus protection for your devices by clicking below.',
    );
    setBitDefenderBtnTitle('Access Portal');
    setBitdefenderActive(true);
    handleClose();
  };

  const calculateCreditSummary = useMemo(() => {
    if (!report.data) return CreditSummaries;

    const { accounts, inquiries } = report.data;
    const grossMonthlyIncome = user.data.grossIncome;

    let openAccountsCount = 0;
    let totalBalance = 0;
    let totalCreditLimit = 0;
    let totalMonthlyPayments = 0;
    let negativeAccountsCount = 0;

    groupAccounts(accounts)
      .sort((account1, account2) => {
        return `${account2[0].dateOpened}`.localeCompare(
          account1[0].dateOpened,
        );
      })
      .map((acc) => acc[0])
      .forEach((account: any) => {
        totalBalance += account.balance;
        totalCreditLimit += account.creditLimit;
        totalMonthlyPayments += account.monthlyPayment;

        if (account.status === 'Open') {
          openAccountsCount++;
        }

        if (account.remarks === 'Negative') {
          negativeAccountsCount++;
        }
      });

    const creditUtilization = (totalBalance / totalCreditLimit) * 100 || 0;
    const debtToIncomeRatio =
      (totalMonthlyPayments / grossMonthlyIncome) * 100 || 0;

    return CreditSummaries.map((summary, index) => {
      switch (index) {
        case 0:
          return { ...summary, value: openAccountsCount.toString() };
        case 1:
          return { ...summary, value: inquiries.length.toString() };
        case 2:
          return { ...summary, value: `${creditUtilization.toFixed(0)}%` };
        case 3:
          return {
            ...summary,
            value: `${((negativeAccountsCount / accounts.length) * 100).toFixed(0)}%`,
          };
        case 4:
          return {
            ...summary,
            value: grossMonthlyIncome
              ? `${debtToIncomeRatio.toFixed(0)}%`
              : 'N/A',
          };
        default:
          return summary;
      }
    });
  }, [report, user]);

  return (
    <Page title='Dashboard Home'>
      {mounted && (
        <Container
          data-aos={!isMobile ? 'fade-left' : 'fade-up'}
          className='!max-w-[1360px] !px-0 pb-[105px]'
        >
          <HomeHeader name={userData?.firstName} />
          <Grid container spacing={3} className='pb-10'>
            <Grid item sm={6} md={9} className='flex !flex-col gap-6 !w-full'>
              <CreditScores
                isOnTrial={planState !== PlanState.TRIAL}
                scores={creditScoreData}
                lastUpdated={reportData.date}
                summary={creditSummaryData}
              />

              {(plan === Plan.INSIGHTS || plan === Plan.FTC_THEFT) && (
                <ProtectionLevel classes='flex md:hidden' />
              )}

              <Box className='flex md:hidden'>
                {isMobile && (
                  <Box ref={scoreRef} className='min-h-[400px] w-full'>
                    <ScoreTracker
                      classes='flex md:hidden'
                      isOnTrial={planState !== PlanState.TRIAL}
                      visible={visibleScore}
                    />
                  </Box>
                )}
              </Box>

              <UpgradeProtection classes='flex md:hidden' />

              {plan !== Plan.CREDIT_MONITORING && (
                <Box ref={donutRef}>
                  <AIDisputeResolutions visible={visibleDonut} />
                </Box>
              )}

              <Box className='hidden lg:flex'>
                {isLG && (
                  <Box
                    ref={scoreRef}
                    className='min-h-[452px] overflow-y-hidden overflow-x-auto hidden lg:flex !w-full'
                  >
                    <ScoreTracker
                      classes='hidden lg:flex'
                      isOnTrial={planState !== PlanState.TRIAL}
                      visible={visibleScore}
                    />
                  </Box>
                )}
              </Box>
              {plan === Plan.FTC_THEFT && (
                <Box ref={identifyRef}>
                  {visibleIdentity && (
                    <IdentityRestoration data={IdentifyResotrationDatas} />
                  )}
                </Box>
              )}
              <Box className='flex w-full'>
                <BitDefender
                  btnTitle={bitDefenderBtnTitle}
                  title={bitDefenderTitle}
                  bitdefenderActive={bitdefenderActive}
                  onBitDefender={handleBitDefender}
                />
              </Box>
            </Grid>
            <Grid item sm={6} md={3} className='flex !flex-col gap-6'>
              {(plan === Plan.INSIGHTS || plan === Plan.FTC_THEFT) && (
                <ProtectionLevel classes='hidden md:flex' />
              )}
              {plan !== Plan.FTC_THEFT && (
                <UpgradeProtection classes='hidden md:flex' />
              )}
              {plan !== Plan.CREDIT_MONITORING && <RequiredDocuments />}
              <CreditAdvisor />
            </Grid>
          </Grid>

          <Box className='hidden md:flex lg:hidden'>
            {isMD && !isLG && (
              <Box
                ref={scoreRef}
                className='min-h-[460px] hidden md:flex lg:hidden overflow-auto'
              >
                <ScoreTracker
                  classes='hidden md:flex lg:hidden'
                  isOnTrial={planState !== PlanState.TRIAL}
                />
              </Box>
            )}
          </Box>

          <Box ref={creditSummaryRef}>
            {visibleCreditSummary && (
              <CreditSummary data={calculateCreditSummary} />
            )}
          </Box>
          <BitDefenderModal
            visible={showBitDefenderModalShow}
            onClose={handleClose}
            handleModalNext={handleModalNext}
          />
        </Container>
      )}
    </Page>
  );
}

const propTypes = {
  report: PropTypes.exact({
    data: PropTypes.any,
    status: PropTypes.string,
    error: PropTypes.string,
  }),
  user: PropTypes.exact({
    data: PropTypes.any,
    status: PropTypes.string,
    error: PropTypes.string,
  }),
};
Home.propTypes = propTypes;

export default connect(
  ({ report, user }) => ({
    report,
    user,
  }),
  {},
)(Home);
