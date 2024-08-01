import { useTheme } from '@mui/material';

import { Any, AnyObject } from '../types';

export const getStatusColor = (status: string): string => {
  const theme: Any = useTheme();
  switch (status) {
    case 'unspecified':
      return theme.palette.colors.blue[1];
    case 'positive':
    case 'deleted':
    case 'resolved':
    case 'updated':
      return theme.palette.colors.green[1];
    case 'in dispute':
      return theme.palette.colors.orange[1];
    case 'verified':
    case 'negative':
      return theme.palette.colors.red[1];
    default:
      return theme.palette.colors.blue_grey[4];
  }
};

export const getTableCellColor = (value: Any): AnyObject => {
  const theme: Any = useTheme();
  switch (value) {
    case '':
      return {
        backgroundColor: theme.palette.grey[0],
        color: theme.palette.grey[0],
      };
    case 'OK':
      return {
        backgroundColor: theme.palette.colors.green[2],
        color: theme.palette.grey[0],
      };
    case '30':
      return {
        backgroundColor: theme.palette.colors.yellow[2],
        color: theme.palette.grey[0],
      };
    case '60':
      return {
        backgroundColor: theme.palette.colors.orange[2],
        color: theme.palette.grey[0],
      };
    case '90':
      return {
        backgroundColor: theme.palette.colors.red[2],
        color: theme.palette.grey[0],
      };
    case '120':
      return {
        backgroundColor: theme.palette.colors.statuses.red_600,
        color: theme.palette.grey[0],
      };
    case '150':
      return {
        backgroundColor: theme.palette.colors.hot_red[2],
        color: theme.palette.grey[0],
      };
    case '180':
      return {
        backgroundColor: theme.palette.grey[0],
        color: theme.palette.grey[900],
      };
    case 'CO':
    case 'RF':
    case 'PP':
    case 'VS':
      return {
        backgroundColor: theme.palette.grey.MID,
        color: theme.palette.grey[0],
      };
    default:
      return {
        backgroundColor: theme.palette.grey[100],
        color: theme.palette.grey[0],
      };
  }
};

export const getColor = (str: string) => {
  if (str) {
    if (
      str.includes('Verified') ||
      str.includes('Negative') ||
      str.includes('Not Available')
    ) {
      return '#DC425F';
    }
    if (str.includes('None')) {
      return '#AFADAB';
    }
    if (
      (str && str.includes('Positive')) ||
      str.includes('Deleted') ||
      str.includes('Resolved') ||
      str.includes('Updated') ||
      str.includes('Active')
    ) {
      return '#82C441';
    }
    if (str.includes('In Dispute') || str.includes('Pending')) {
      return '#FF802D';
    }
    if (str.includes('Unspecified') || str.includes('Update Dispute')) {
      return '#60CAE4';
    }
  }
  return '';
};

export const getBgColor = (num: any) => {
  switch (num) {
    case '':
      return '!bg-gray-50';
    case 'OK':
      return '!bg-green-500';
    case '30':
      return '!bg-yellow';
    case '60':
      return '!bg-orange';
    case '90':
      return '!bg-red-500';
    case '120':
      return '!bg-red-600';
    case '150':
      return '!bg-red-700';
    case '180':
      return '!bg-grey-50';
    case undefined:
      return '!bg-gray-100';
    case null:
      return '!bg-white';
    case 'CO':
    case 'RF':
    case 'PP':
    case 'VS':
      return '!bg-gray-500';
    default:
      return '';
  }
};

export const percentageToHex = (percentage: number) => {
  const hex = Math.round(percentage * 2.55)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
  return hex;
};
