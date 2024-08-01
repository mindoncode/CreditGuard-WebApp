import { createSvgIcon } from '@mui/material';
import React from 'react';

const CheckedIcon = createSvgIcon(
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='24' height='24' rx='12' fill='#82C441' />
    <path
      d='M10.0002 15.8351C9.99952 15.8351 9.99885 15.8351 9.99819 15.8351C9.86485 15.8345 9.73752 15.7811 9.64352 15.6858L6.97686 12.9778C6.78286 12.7811 6.78552 12.4645 6.98219 12.2705C7.17886 12.0771 7.49619 12.0791 7.68952 12.2758L10.0022 14.6251L16.3129 8.31447C16.5082 8.11914 16.8249 8.11914 17.0202 8.31447C17.2155 8.5098 17.2155 8.82649 17.0202 9.02183L10.3535 15.6885C10.2602 15.7825 10.1329 15.8351 10.0002 15.8351Z'
      fill='white'
    />
  </svg>,
  'Checked',
);

export default CheckedIcon;
