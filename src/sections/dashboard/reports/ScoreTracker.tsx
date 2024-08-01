import { Box } from '@mui/material';
import { format, parse, parseISO } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import {
  CardWithContainer,
  ScoreTrackerChart,
  Text,
} from '../../../components';
import { getCreditScoresThunk } from '../../../redux/credit-score/thunk';
import { bureaus, getPrevious12Months } from '../../../utils';

function ScoreTracker({ getCreditScores, creditScore, isOnTrial = true }: any) {
  const [headers, setHeaders] = useState<any>(
    getPrevious12Months().map((date) => ({ title: date, name: date })),
  );
  const [data, setData] = useState<any[]>(
    isOnTrial
      ? [
          {
            name: 'TransUnion',
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: 'Experian',
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: 'Equifax',
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
        ]
      : [
          {
            name: 'Equifax',
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
        ],
  );

  useEffect(() => {
    getCreditScores();
  }, []);

  useEffect(() => {
    if (creditScore.data) {
      const creditScores = creditScore.data.map((_creditScore: any) => ({
        ..._creditScore,
        date: format(parseISO(_creditScore.report.date), 'MM/yy'),
      }));

      const headersData = getPrevious12Months(
        creditScores.map((_creditScore: any) => _creditScore.report.date),
      ).map((date) => {
        const reportDate = creditScores.find(
          (_creditScore: any) => _creditScore.date === date,
        )?.report.date;

        return {
          title: date,
          name: reportDate
            ? format(parseISO(reportDate), 'MMMM dd, yyyy')
            : format(parse(date, 'MM/yy', new Date()), 'MMMM yyyy'),
        };
      });

      const chartData = bureaus.map((bureau: any) => ({
        name: bureau.name,
        data: headersData.map(
          (header: any) =>
            creditScores.find(
              (_creditScore: any) =>
                _creditScore.date === header.title &&
                _creditScore.bureau === bureau.name,
            )?.score || 0,
        ),
      }));

      setHeaders(headersData);
      setTimeout(() => {
        setData(isOnTrial ? chartData : [chartData[2]]);
      }, 10);
    }
  }, [creditScore?.data]);

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Score Tracker'
              classes='!text-2xl md:!text-[32px] !font-semibold !tracking-[0px]'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title={`A high credit score means a better chance of receiving credit when you apply. 
              With the AIIDPRO Score Tracker, you can arm yourself with knowledge-and know when 
              it's time to take steps to improve your score. That way you'll be prepared when you're ready to make your next major purchase.`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title={`The Score Tracker retrieves your updated credit score each month, 
              so you can see how your score changes over time. If you are building a better score, you'll be able to watch your efforts paying off. 
              If you already have a good score, you can monitor it to make sure nothing unexpected happens.`}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
        <CardWithContainer
          bg='white'
          classes='!px-0 md:!px-4 !pb-4 !gap-6 '
          aos
        >
          <Text
            kind='subtitle'
            title='Score Tracker'
            classes='md:!pl-4 !tracking-[0px]'
          />
          <Box className='overflow-auto md:max-w-none -ml-4 md:ml-0'>
            <ScoreTrackerChart
              isOnTrial={isOnTrial}
              data={data}
              xHeaders={headers}
            />
          </Box>
        </CardWithContainer>
      </Box>
    </CardWithContainer>
  );
}

export default connect(({ creditScore }) => ({ creditScore }), {
  getCreditScores: getCreditScoresThunk,
})(ScoreTracker);
