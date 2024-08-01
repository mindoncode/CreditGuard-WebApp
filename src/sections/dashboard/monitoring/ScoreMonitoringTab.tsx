import { Box } from '@mui/material';
import { format, parseISO } from 'date-fns';
import React, { useEffect, useState } from 'react';

import { CardWithContainer, Text } from '../../../components';
import { AnyObject } from '../../../types';
import MonitoringTable from './monitoring-table';

function ScoreMonitoringTab({ alert }: AnyObject) {
  const [showMore, setShowMore] = useState(false);

  const [scoreChanges, setScoreChanges] = useState<AnyObject[]>([]);

  useEffect(() => {
    const data = alert.data
      .filter(
        (_alert: any) =>
          _alert.action === 'CHANGED' && _alert.alertType === 'SCORE',
      )
      .map((_alert: any) => {
        const riskFactors = [
          ...new Set(
            _alert.meta.creditScore.riskFactor
              ?.split(' [-] [+] ')
              .map((phrase: string) => {
                return phrase.split('.')[0];
              }),
          ),
        ].filter((_data: any) => _data);

        return {
          id: _alert.id,
          alertDate: format(parseISO(_alert.report.date), 'dd/MM/yyyy'),
          alertType: 'Score Change',
          source: _alert.bureau,
          message: `${_alert.message}, new score is ${_alert.meta.creditScore.score}`,
          options: {
            type: 'score',
            optionsData: riskFactors.map((factor, index) => ({
              title: `Score Factor ${index + 1}`,
              content: factor,
            })),
          },
        };
      });
    setScoreChanges(data);
  }, [alert]);

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text title='Score Monitoring' kind='title1' />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Your score matters and you want to know about changes when they occur. AIIDPRO 24-hour automated score monitoring service keeps an eye on your score and alerts you if it goes up or down by more than ten points.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          {showMore && (
            <Box className='flex flex-col gap-6'>
              <Text
                title='We check your credit score daily and you will receive prompt email notification for any significant changes. Changes in your credit score can indicate progress toward your financial goals, problems with data reported by creditors and even be a sign of identity theft. If your score unexpectedly goes down, it could be a sign that someone has opened a new account in your name or of unauthorized charges on one of your existing accounts.'
                kind='comment'
                classes='!text-gray-500'
              />
              <Text
                title='Once you receive an email message alerting you of a change, simply log on to your AIIDPRO account to review the alert. If you have questions about the changes to your credit report that caused the score change, you can refresh your report (if available) or purchase a new report to view your updated credit file.'
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
          )}
          <Box
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col cursor-pointer gap-4 ${showMore ? 'mb-4' : 'mb-3'}`}
          >
            <Text
              title={`${showMore ? 'Show Less' : 'Show More'}`}
              kind='comment'
              classes='!inline underline underline-offset-2 text-green-500 !font-semibold'
            />
          </Box>
          <Box className='flex flex-col gap-10'>
            <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
              <MonitoringTable data={scoreChanges} type='scoreMonitoring' />
            </CardWithContainer>
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default ScoreMonitoringTab;
