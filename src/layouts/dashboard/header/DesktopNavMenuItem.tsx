import { Button, useTheme } from '@mui/material';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Any } from '../../../types';

function DesktopNavMenuItem({ text, link, startIcon }: any) {
  const theme: Any = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const active = location.pathname.startsWith(link);

  return (
    <Button
      variant='contained'
      sx={{
        mx: 1,
        py: 1.2,
        background: active ? theme.palette.grey[100] : theme.palette.grey[800],
        color: active ? theme.palette.grey[800] : theme.palette.grey[300],
        boxShadow: 0,
        '&:hover': {
          background: theme.palette.grey[0],
          color: theme.palette.grey[900],
        },
      }}
      startIcon={startIcon}
      onClick={() => {
        navigate(link);
      }}
    >
      {text}
    </Button>
  );
}

export default DesktopNavMenuItem;
