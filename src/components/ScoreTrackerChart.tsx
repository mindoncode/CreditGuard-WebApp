import '../assets/css/tooltip.css';

import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';
import Chart from 'react-apexcharts';

import { AnyObject } from '../types';
import { bureaus, COLORS } from '../utils';

const ScoreTrackerChartPropTypes = {
  isOnTrial: PropTypes.bool,
  data: PropTypes.any,
  xHeaders: PropTypes.any,
};
type Props = InferProps<typeof ScoreTrackerChartPropTypes> | AnyObject;

function ScoreTrackerChart(props: Props) {
  const { isOnTrial, data, xHeaders } = props;

  const options: any = {
    chart: {
      maxHeight: 350,
      toolbar: {
        show: false,
      },
      width: 950,
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 800,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 800,
        },
      },
    },
    colors: isOnTrial
      ? [COLORS.chartBlue, COLORS.chartPink, COLORS.chartRed]
      : [COLORS.chartRed],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: isOnTrial ? 7 : 20,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
        columnWidth: '60%',
        barHeight: '70%',
        distributed: false,
        rangeBarOverlap: true,
        rangeBarGroupRows: false,
        hideZeroBarsWhenGrouped: false,
        isDumbbell: false,
        dumbbellColors: undefined,
        isFunnel: false,
        isFunnel3d: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      width: 2,
      colors: [COLORS.white],
    },
    xaxis: {
      categories: xHeaders.map((header: any) => header.title),
      labels: {
        style: {
          colors: COLORS.gray50070,
          fontSize: '14px',
          fontFamily: 'Poppins',
          fontWeight: 400,
        },
      },
      axisBorder: {
        show: false,
        color: '#78909C',
        offsetX: 0,
        offsetY: 0,
      },
      axisTicks: {
        show: false,
        borderType: 'solid',
        color: '#78909C',
        width: 6,
        offsetX: 0,
        offsetY: 0,
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: COLORS.gray50070,
          fontSize: '14px',
          fontFamily: 'Poppins',
          fontWeight: 400,
        },
      },
    },
    legend: {
      show: false,
    },
    fill: {
      opacity: 1,
    },
    toolbar: {
      show: false,
    },
    tooltip: {
      enabled: true,
      tooltips: {
        mode: 'index',
      },
      scales: {
        yAxes: [
          {
            ticks: {
              beginAtZero: true,
            },
          },
        ],
      },
      custom({ series, seriesIndex, dataPointIndex }: any) {
        return (
          `<div class="toolTipContainer toolTipContainer${seriesIndex}">` +
          `<div class="item_title">` +
          `${isOnTrial ? bureaus.map((bureau: any) => bureau.name)[seriesIndex] : 'Equifax'} : ` +
          `<div class = "value">${series[seriesIndex][dataPointIndex]}</div>
                 </div>` +
          `<div class="item_date">${
            xHeaders[dataPointIndex].name // Dec 10, 2023
          }</div>` +
          `<div>`
        );
      },
      style: {
        fontSize: '20px',
        fontFamily: 'Roboto',
      },
      marker: {
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 1536,
        options: {
          chart: {
            width: 970,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
    grid: {
      show: true,
      borderColor: COLORS.gray100,
      borderWidth: '1px',
      strokeDashArray: 0,
      position: 'back',
      row: {
        colors: undefined,
        opacity: 0.5,
      },
      column: {
        colors: undefined,
        opacity: 0.5,
      },
      padding: {
        top: 0,
        right: 0,
        bottom: -12,
        left: 12,
      },
    },
  };

  return <Chart options={options} series={data} type='bar' height={340} />;
}

export default ScoreTrackerChart;
