import { createSvgIcon } from '@mui/material';
import React from 'react';

const CheckedSelectIcon = createSvgIcon(
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <circle opacity='0.1' cx='12' cy='12' r='12' fill='#95DF4D' />
    <circle opacity='0.3' cx='12' cy='12' r='9' fill='#95DF4D' />
    <path
      d='M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z'
      fill='#95DF4D'
    />
  </svg>,
  'CheckedSelect',
);

export default CheckedSelectIcon;
