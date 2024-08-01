import { LoadingButton } from '@mui/lab';
import { styled } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import Image from './Image';

const CommonButtonPropTypes = {
  title: PropTypes.string,
  kind: PropTypes.oneOf([
    'dark',
    'darkNotHover',
    'light',
    'red',
    'custom',
    'gray',
    'grayHoverBlack',
    'gray3',
    'gray5',
    'gray100',
    'gray200',
    'gray850',
    'transparentUnderline',
    'transparentGreen',
    'transparentGray',
    '',
  ]),
  classes: PropTypes.string,
  icon: PropTypes.any,
  suffix: PropTypes.any,
  type: PropTypes.string,
  iconClasses: PropTypes.string,
  disabled: PropTypes.bool,
  suffixClasses: PropTypes.string,
  onAction: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
type Props = InferProps<typeof CommonButtonPropTypes> | AnyObject;

function CommonButtonBase(props: Props) {
  const {
    title,
    kind = 'dark',
    icon,
    classes = '',
    suffix,
    type,
    disabled = false,
    iconClasses,
    suffixClasses,
    onAction,
    loading = false,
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
      case 'grayHoverBlack':
        return '!bg-gray-50 !text-gray-900 hover:!bg-black hover:!text-white';
      case 'gray3':
        return '!bg-gray-3 !text-gray-500 hover:!bg-gray-100';
      case 'gray5':
        return ' !text-gray-500 hover:!bg-gray-1000';
      case 'gray100':
        return 'bg-gray-100 !text-black ';
      case 'gray200':
        return ' !text-gray-500 !bg-gray-200';
      case 'gray850':
        return ' !text-[#BABABA] !bg-gray-850 hover:!bg-[#2d2b2b]';
      case 'transparentUnderline':
        return ' !text-gray-800 !bg-transparent !underline !underline-offset-1 !w-fit';
      case 'transparentGreen':
        return ' !text-white !bg-transparent hover:!bg-green-100 border border-green-100';
      case 'transparentGray':
        return ' !text-white !bg-transparent hover:!bg-red-500 border border-[#868891]';
      default:
        return '';
    }
  };

  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  return (
    <LoadingButton
      className={`w-full !rounded-2xl h-12 !normal-case ${styles()} ${classes}`}
      component='label'
      onClick={() => {
        // e.preventDefault();
        // e.stopPropagation();
        onAction();
      }}
      disabled={disabled}
      loading={loading}
    >
      {!loading && icon && <Image source={icon} classes={iconClasses} />}
      {title}
      {!loading && suffix && <Image source={suffix} classes={suffixClasses} />}
      {!loading && type && <VisuallyHiddenInput type='file' />}
    </LoadingButton>
  );
}

export default CommonButtonBase;
