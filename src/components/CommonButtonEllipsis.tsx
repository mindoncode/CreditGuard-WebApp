import { Box, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import Image from './Image';

const CommonButtonEllipsisPropTypes = {
  title: PropTypes.string,
  kind: PropTypes.oneOf([
    'dark',
    'light',
    'darkNotHover',
    'red',
    'custom',
    'gray',
    'gray3',
    'gray5',
    'gray100',
    'gray200',
  ]),
  classes: PropTypes.string,
  icon: PropTypes.any,
  suffix: PropTypes.any,
  iconClasses: PropTypes.string,
  disabled: PropTypes.bool,
  titleClasses: PropTypes.string,
  suffixClasses: PropTypes.string,
  onAction: PropTypes.func.isRequired,
};
type Props = InferProps<typeof CommonButtonEllipsisPropTypes> | AnyObject;

function CommonButtonEllipsis(props: Props) {
  const {
    title,
    kind = 'dark',
    icon,
    classes = '',
    suffix,
    disabled = false,
    iconClasses,
    suffixClasses,
    titleClasses,
    onAction,
  } = props;

  const styles = () => {
    switch (kind) {
      case 'dark':
        return '!text-white !bg-gray-900 hover:!bg-red-500';
      case 'darkNotHover':
        return '!text-white !bg-gray-900';
      case 'light':
        return '!text-gray-900 !bg-white hover:!text-white hover:!bg-red-500';
      case 'red':
        return '!text-white !bg-red-500 hover:!bg-red-600';
      case 'gray':
        return '!bg-gray-50 !text-gray-900 hover:!bg-gray-100';
      case 'gray3':
        return '!bg-gray-3 !text-gray-500 hover:!bg-gray-100';
      case 'gray5':
        return ' !text-gray-500 hover:!bg-gray-1000';
      case 'gray100':
        return 'bg-gray-100 !text-black ';
      case 'gray200':
        return ' !text-gray-500 !bg-gray-200';
      default:
        return '';
    }
  };

  return (
    <Button
      className={`w-full !rounded-2xl h-12 !text-sm !normal-case !font-normal ${styles()} ${classes}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onAction();
      }}
      disabled={disabled}
    >
      <Box className='flex flex-row !items-center w-full'>
        {icon && <Image source={icon} classes={iconClasses} />}
        <Typography className={titleClasses}>{title}</Typography>
      </Box>
      {suffix && <Image source={suffix} classes={suffixClasses} />}
    </Button>
  );
}

export default CommonButtonEllipsis;
