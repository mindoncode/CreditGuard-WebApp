import React from 'react';
import Chart from 'react-apexcharts';

type TSimpleDonute = {
  series: number[];
  colors: string[];
  labels: string[];
};

function SimpleDonut({ series, colors, labels }: TSimpleDonute) {
  const options: any = {
    chart: {
      type: 'donut',
      animations: {
        enabled: true,
        easing: 'easeout',
        speed: 2000,
        animateGradually: {
          enabled: true,
          delay: 300,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 2000,
        },
      },
    },
    colors,
    labels,
    dataLabels: {
      enabled: false,
    },
    sparkline: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      show: false,
      showForSingleSeries: false,
      showForNullSeries: true,
      showForZeroSeries: true,
      floating: false,
      fontSize: '14px',
      fontFamily: 'Helvetica, Arial',
      fontWeight: 400,
      formatter: undefined,
      inverseOrder: false,
      width: undefined,
      height: undefined,
      tooltipHoverFormatter: undefined,
      customLegendItems: [],
      offsetX: 0,
      offsetY: 0,
      labels: {
        colors: undefined,
        useSeriesColors: false,
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 240,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
    plotOptions: {
      pie: {
        donut: {
          size: '33px',
        },
      },
    },
  };

  return (
    <Chart
      options={options}
      series={series}
      type='donut'
      className='m-auto flex justify-center'
      height={282}
    />
  );
}

export default SimpleDonut;
