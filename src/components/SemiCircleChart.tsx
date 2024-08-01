import { Box, Typography } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import Chart from 'react-apexcharts';

import { AnyObject } from '../types';
import { COLORS } from '../utils';
import { AnimPopup } from './animate';
import Text from './Text';

const SemiCircleChartPropTypes = {
  val: PropTypes.number.isRequired,
  index: PropTypes.number,
  delay: PropTypes.bool,
  remarks: PropTypes.string,
};
type Props = InferProps<typeof SemiCircleChartPropTypes> | AnyObject;

function SemiCircleChart(props: Props) {
  const { val, index = 0, delay = true, remarks = '' } = props;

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
      height: 350,
      type: 'radialBar',
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: true,
        easing: 'easein',
        speed: 1800,
        animateGradually: {
          enabled: true,
          delay: 500,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 500,
        },
      },
    },
    colors: [color],
    plotOptions: {
      radialBar: {
        startAngle: -128,
        endAngle: 128,
        width: 130,
        hollow: {
          size: '67%',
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
            fontSize: '53px',
            fontFamily: 'Poppins',
            fontWeight: 500,
            color,
            offsetY: 20,
            formatter() {
              return '';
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
    <Box className='relative flex justify-center items-center'>
      <Chart
        options={options}
        series={[value / 8.5]}
        type='radialBar'
        height={290}
      />
      <Box className='absolute top-[108px] -mt-0.5'>
        <AnimPopup
          width={120}
          height={64}
          delay={delay ? 3.5 + index * 1.5 : 0}
        >
          <Typography className='!font-medium !text-[53px]' sx={{ color }}>
            {value}
          </Typography>
        </AnimPopup>
      </Box>
      <Box className='absolute top-[200px] z-10 -mt-0.5'>
        <AnimPopup
          width={140}
          height={48}
          delay={delay ? 3.5 + index * 1.5 : 0}
        >
          <Box
            bgcolor={color}
            borderRadius='40px'
            className='border-[10px] border-[#F9FAFB] px-[5px] py-[3px]'
          >
            <Text
              title={remarks}
              classes='flex justify-center text-white px-2 !text-[14px] whitespace-nowrap'
              reduce='xs'
            />
          </Box>
        </AnimPopup>
      </Box>
    </Box>
  );
}

export default SemiCircleChart;
