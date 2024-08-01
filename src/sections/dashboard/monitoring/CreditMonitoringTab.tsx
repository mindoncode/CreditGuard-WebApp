import { Box, Divider, Typography } from '@mui/material';
import { format, parseISO } from 'date-fns';
import numeral from 'numeral';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { CardWithContainer, Text } from '../../../components';
import SubText from '../../../components/SubText';
import { AnyObject } from '../../../types';
import { creditMonitoringSignals } from '../../../utils/data';
import MonitoringTable from './monitoring-table';

function CreditMonitoringTab({ alert }: AnyObject) {
  const [creditMonitoring, setCreditMonitoring] = useState<AnyObject[]>([]);

  useEffect(() => {
    const data = alert.data
      .filter((_alert: any) => _alert.alertType === 'ACCOUNT')
      .map((_alert: any) => {
        return {
          id: 1,
          alertDate: format(parseISO(_alert.report.date), 'dd/MM/yyyy'),
          alertType: 'Updated Account',
          source: _alert.bureau,
          message: _alert.message,
          options: {
            type: 'credit',
            optionsData: [
              {
                title: 'Reported By',
                content: _alert.meta.account.creditor,
              },
              {
                title: 'Balance Amount',
                content:
                  numeral(_alert.meta.account.balance).format('$0,0.00') || '-',
              },
              {
                title: 'Open Date',
                content: format(
                  parseISO(_alert.meta.account.dateOpened),
                  'dd/MM/yyyy',
                ),
              },
              {
                title: 'Account Status',
                content: _alert.meta.account.status,
              },
              {
                title: 'Comment',
                content: _alert.meta.account.comments,
              },
            ],
          },
        };
      });
    setCreditMonitoring(data);
  }, [alert]);

  const [showMore, setShowMore] = useState(false);

  const currentCreditMonitoringStatus = [
    'Experian',
    'Equifax',
    'TransUnion',
    'Enhanced Monitoring',
  ];

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text title='Credit Monitoring' kind='title1' />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title={`You can't monitor your credit 24-7, but we can. AIIDPRO 24-hour automated credit monitoring service offers you continuous protection, so you can be sure your identity remains under your control.`}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          {showMore && (
            <Box className='flex flex-col gap-4'>
              <Text
                title='With our credit monitoring service, you will receive prompt email notification of any suspicious changes made to your credit file that could signal identity theft. These include:'
                kind='comment'
                classes='!text-gray-500'
              />
              <Box className='flex flex-col pl-2 '>
                {creditMonitoringSignals.map((signal, index) => (
                  <Box
                    className='flex flex-row gap-3 items-center'
                    key={`${`key${index}`}`}
                  >
                    <Box className='w-1 h-1 rounded-full bg-gray-500' />
                    <Text
                      title={signal}
                      kind='comment'
                      classes='!text-gray-500'
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          )}
          <Box
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col cursor-pointer gap-4 ${showMore ? 'my-4' : 'mb-3'}`}
          >
            {showMore && (
              <Link to='https://www.identityiq.com/'>
                <Typography
                  component='span'
                  sx={{ wordBreak: 'break-word' }}
                  className='!text-base break-all !-tracking-[0.1px] !text-gray-500'
                >
                  Once you receive an email message alerting you of a change,
                  simply log on to your IdentityIQ account to view a list of
                  recent changes made to your credit report. To read more about
                  the impact of inaccurate or fraudulent information on your
                  credit report, and to learn how to prevent it,
                  <SubText
                    title='read'
                    kind='comment'
                    classes='!mx-1 !text-green-500 underline underline-offset-2 !tracking-[0.01px] !font-semibold'
                  />
                  Why is it Important to Check your Credit Report?
                </Typography>
              </Link>
            )}
            <Text
              title={`${showMore ? 'Show Less' : 'Show More'}`}
              kind='comment'
              classes='!inline underline underline-offset-2 text-green-500 !font-semibold'
            />
          </Box>
          <Box className='flex flex-col gap-10'>
            <Box className='flex flex-col gap-8'>
              <Text
                title='Your current credit monitoring status'
                kind='caption'
                classes='!font-semibold'
              />
              <Box className='flex flex-col gap-4 w-full'>
                {currentCreditMonitoringStatus.map((item, index) => (
                  <Box
                    className='flex flex-col gap-4 md:w-[380px]'
                    key={`${`key${index}`}`}
                  >
                    <Box className='flex flex-row justify-between !text-sm items-center'>
                      <Text
                        title={item}
                        kind='comment'
                        classes='!text-gray-500'
                      />
                      <Box className='flex flex-row items-center h-7 gap-2.5 px-2 py-1 rounded-2xl !bg-[#F4F9EF]'>
                        <Box className='w-2 h-2 rounded-full !bg-green-500' />
                        Active
                      </Box>
                    </Box>
                    <Divider className='!border-gray-100' />
                  </Box>
                ))}
              </Box>
            </Box>
            <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
              <MonitoringTable data={creditMonitoring} type='' />
            </CardWithContainer>
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default CreditMonitoringTab;
