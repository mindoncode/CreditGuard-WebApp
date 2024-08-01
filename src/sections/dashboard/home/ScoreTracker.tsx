import { Box } from '@mui/material';
import { format, parse, parseISO } from 'date-fns';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import {
  CardWithContainer,
  ScoreTrackerChart,
  Text,
} from '../../../components';
import { getCreditScoresThunk } from '../../../redux/credit-score/thunk';
import { AnyObject } from '../../../types';
import { bureaus, getPrevious12Months } from '../../../utils';

const ScoreTrackerPropTypes = {
  isOnTrial: PropTypes.bool.isRequired,
  visible: PropTypes.bool,
  classes: PropTypes.string,
  creditScore: PropTypes.any,
  getCreditScores: PropTypes.func,
};
type Props = InferProps<typeof ScoreTrackerPropTypes> | AnyObject;

function ScoreTracker({
  classes = '',
  isOnTrial,
  visible = true,
  creditScore,
  getCreditScores,
}: Props) {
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
    if (visible && creditScore.data) {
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
  }, [visible, creditScore.data]);

  const scoreChartWidth = () => {
    return window.innerWidth > 640 ? '100%' : window.innerWidth - 16;
  };

  return (
    <CardWithContainer classes={`!px-0 !pb-4 w-full ${classes}`} aos>
      <Text
        kind='subtitle'
        title='Score Tracker'
        classes='px-4 md:px-8'
        reduce='0'
      />
      <Box
        className='px-0 md:px-4 overflow-auto scoreTracker'
        sx={{ width: scoreChartWidth() }}
      >
        {visible && (
          <ScoreTrackerChart
            isOnTrial={isOnTrial}
            data={data}
            xHeaders={headers}
          />
        )}
      </Box>
    </CardWithContainer>
  );
}

export default connect(({ creditScore }) => ({ creditScore }), {
  getCreditScores: getCreditScoresThunk,
})(ScoreTracker);
