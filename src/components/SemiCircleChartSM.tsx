import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import Chart from 'react-apexcharts';

import { AnyObject } from '../types';
import { COLORS } from '../utils';

const SemiCircleChartSMPropTypes = {
  val: PropTypes.number.isRequired,
  index: PropTypes.number,
  delay: PropTypes.bool,
};
type Props = InferProps<typeof SemiCircleChartSMPropTypes> | AnyObject;

function SemiCircleChartSM(props: Props) {
  const { val, index = 0, delay = false } = props;

  const [color, setColor] = useState<string>(COLORS.red600);
  const [value, setValue] = useState<number>(0);
  const [chartLineColor, setChartLineColor] = useState<string>(COLORS.red10);

  useEffect(() => {
    if (val) {
      if (val <= 579) {
        setColor(COLORS.red600);
        setChartLineColor(COLORS.red10);
      } else if (val >= 580 && val <= 669) {
        setChartLineColor(COLORS.orange10);
        setColor(COLORS.orange);
      } else if (val >= 670 && val <= 739) {
        setChartLineColor(COLORS.yellow10);
        setColor(COLORS.yellow);
      } else if (val >= 740 && val <= 799) {
        setChartLineColor(COLORS.green30010);
        setColor(COLORS.green300);
      } else if (val >= 800) {
        setChartLineColor(COLORS.green10);
        setColor(COLORS.green500);
      }
    }

    if (!delay) setValue(val);
    else
      setTimeout(
        () => {
          setValue(val);
        },
        3000 + index * 1500,
      );
  }, [val]);

  const options: any = {
    chart: {
      height: 200,
      type: 'radialBar',
      sparkline: {
        enabled: true,
      },
    },
    colors: [color],
    plotOptions: {
      radialBar: {
        startAngle: -128,
        endAngle: 128,
        width: 20,
        hollow: {
          size: '53%',
        },
        track: {
          background: chartLineColor,
        },
        dataLabels: {
          name: {
            show: false,
            offsetY: 100,
            backgroundColor: '#249EFA',
            padding: 2,
            fontSize: '14px',
            fontWeight: 400,
          },
          value: {
            show: true,
            fontSize: '18px',
            fontFamily: 'Poppins',
            fontWeight: 500,
            color,
            offsetY: 6,
            formatter() {
              return val;
            },
          },
        },
      },
    },
    stroke: {
      lineCap: 'round',
    },
    labels: ['Cricket'],
  };

  return (
    <Box className='absolute top-5 -left-[90px] flex justify-center items-center'>
      <Chart
        options={options}
        series={[value / 8.5]}
        type='radialBar'
        height={90}
      />
    </Box>
  );
}

export default SemiCircleChartSM;
