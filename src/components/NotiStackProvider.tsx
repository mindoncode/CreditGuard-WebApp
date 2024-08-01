import { GlobalStyles } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { SnackbarProvider, useSnackbar } from 'notistack';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useRef } from 'react';

import { type Any } from '../types';
import { IconButtonAnimate } from './animate';
import SnackbarIcon from './SnackbarIcon';

let useSnackbarRef: Any;

function SnackbarUtilsConfigurator() {
  useSnackbarRef = useSnackbar();
  return null;
}

const toast = {
  success(msg: string) {
    this.toast(msg, 'success');
  },
  warning(msg: string) {
    this.toast(msg, 'warning');
  },
  info(msg: string) {
    this.toast(msg, 'info');
  },
  error(msg: string) {
    this.toast(msg, 'error');
  },
  toast(msg: string, variant = 'default') {
    if (!useSnackbarRef)
      throw new Error('Snackbar must be use inside SnackbarProvider');
    useSnackbarRef.enqueueSnackbar(msg, { variant });
  },
};

function SnackbarStyles() {
  const theme: Any = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <GlobalStyles
      styles={{
        '#root': {
          '& .SnackbarContent-root': {
            width: '100%',
            padding: theme.spacing(1),
            margin: theme.spacing(0.25, 0),
            boxShadow: theme.customShadows.z8,
            borderRadius: theme.shape.borderRadius,
            color: theme.palette.grey[isLight ? 0 : 800],
            backgroundColor: theme.palette.grey[isLight ? 900 : 0],
            '&.SnackbarItem-contentRoot, &.SnackbarItem-variantSuccess, &.SnackbarItem-variantError, &.SnackbarItem-variantWarning, &.SnackbarItem-variantInfo':
              {
                color: theme.palette.text.primary,
                backgroundColor: theme.palette.background.paper,
              },
            [theme.breakpoints.up('md')]: {
              minWidth: 240,
            },
          },
          '& .SnackbarItem-message': {
            padding: '0 !important',
            fontWeight: theme.typography.fontWeightMedium,
          },
          '& .SnackbarItem-action': {
            marginRight: 0,
            color: theme.palette.action.active,
            '& svg': { width: 20, height: 20 },
          },
        },
      }}
    />
  );
}

const NotiStackProviderPropTypes = {
  children: PropTypes.node.isRequired,
};

type NotiStackProviderTypes = InferProps<typeof NotiStackProviderPropTypes>;

function NotiStackProvider({ children }: NotiStackProviderTypes) {
  const notiStackRef: Any = useRef(null);

  return (
    <>
      <SnackbarStyles />

      <SnackbarProvider
        ref={notiStackRef}
        dense
        maxSnack={5}
        // preventDuplicate
        autoHideDuration={3000}
        variant='default'
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        iconVariant={{
          default: <SnackbarIcon icon='eva:bell-fill' color='primary' />,
          info: <SnackbarIcon icon='eva:info-fill' color='info' />,
          success: (
            <SnackbarIcon icon='eva:checkmark-circle-2-fill' color='success' />
          ),
          warning: (
            <SnackbarIcon icon='eva:alert-triangle-fill' color='warning' />
          ),
          error: <SnackbarIcon icon='eva:alert-circle-fill' color='error' />,
        }}
        action={(snackbarId) => (
          <IconButtonAnimate
            size='small'
            onClick={() => {
              notiStackRef.current.closeSnackbar(snackbarId);
            }}
            sx={{ p: 0.5 }}
          >
            {/* <Iconify icon='eva:close-fill' /> */}
          </IconButtonAnimate>
        )}
      >
        <SnackbarUtilsConfigurator />
        {children}
      </SnackbarProvider>
    </>
  );
}

NotiStackProvider.propTypes = NotiStackProviderPropTypes;

export default NotiStackProvider;

export { toast };
