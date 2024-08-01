import {
  Divider,
  ListItemButton,
  ListItemText,
  Typography,
  useTheme,
} from '@mui/material';
import PropTypes, { InferProps } from 'prop-types';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Any, AnyObject } from '../../../types';

const MobileNavMenuItemPropTypes = {
  text: PropTypes.string,
  link: PropTypes.string,
};

type MobileNavMenuItemTypes =
  | InferProps<typeof MobileNavMenuItemPropTypes>
  | AnyObject;

function MobileNavMenuItem({ text, link }: MobileNavMenuItemTypes) {
  const theme: Any = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const active = location.pathname.startsWith(link);

  return (
    <>
      <ListItemButton
        sx={{
          py: 1.5,
          px: 2.5,
          ...(active && {
            background: active
              ? theme.palette.grey[200]
              : theme.palette.grey[800],
            color: active ? theme.palette.grey[800] : theme.palette.grey[300],
            boxShadow: 0,
            '&:hover': {
              background: theme.palette.grey[0],
              color: theme.palette.grey[900],
            },
          }),
        }}
        onClick={() => navigate(link)}
      >
        <ListItemText
          primary={
            <Typography variant='body2' sx={{ py: 1 }}>
              {text}
            </Typography>
          }
        />
      </ListItemButton>
      <Divider component='li' />
    </>
  );
}

MobileNavMenuItem.propTypes = MobileNavMenuItemPropTypes;

export default MobileNavMenuItem;
