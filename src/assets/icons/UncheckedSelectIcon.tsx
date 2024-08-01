import { createSvgIcon } from '@mui/material';
import React from 'react';

const UncheckedSelectIcon = createSvgIcon(
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <circle opacity='0.5' cx='12' cy='12' r='12' fill='#AFADAB' />
    <circle cx='12' cy='12' r='4' fill='#AFADAB' />
  </svg>,
  'UncheckedSelect',
);

export default UncheckedSelectIcon;
