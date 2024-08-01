import Button from '@mui/material/Button';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useState } from 'react';

import { AnyObject } from '../types';
import Image from './Image';

const IconTableButtonPropTypes = {
  title: PropTypes.string,
  kind: PropTypes.oneOf(['dark', 'light', 'red', 'custom', 'gray']),
  classes: PropTypes.string,
  icon: PropTypes.any,
  hoverIcon: PropTypes.any,
  iconClasses: PropTypes.string,
  onAction: PropTypes.func.isRequired,
};
type Props = InferProps<typeof IconTableButtonPropTypes> | AnyObject;

function IconTableButton(props: Props) {
  const {
    title,
    kind = 'dark',
    icon,
    classes = '',
    hoverIcon,
    iconClasses,
    onAction,
  } = props;
  const [bool, setBool] = useState<boolean>(false);

  const styles = () => {
    switch (kind) {
      case 'dark':
        return '!text-white !bg-gray-900 hover:!bg-red-500';
      case 'light':
        return '!text-gray-900 !bg-white hover:!text-white hover:!bg-red-500';
      case 'red':
        return 'text-white hover:!bg-red-500';
      case 'gray':
        return '!bg-gray-50 !text-gray-900 hover:!bg-gFray-100';
      default:
        return '';
    }
  };

  const onMouseOver = () => {
    setBool(true);
  };
  const onMouseLeave = () => {
    setBool(false);
  };
  return (
    <Button
      className={`w-full !rounded-2xl h-12 !normal-case !font-normal  ${styles()} ${classes}`}
      onClick={() => onAction()}
      onMouseOver={onMouseOver}
      onMouseLeave={onMouseLeave}
    >
      {icon && !bool ? (
        <Image source={icon} classes={iconClasses} />
      ) : (
        <Image source={hoverIcon ?? icon} classes={iconClasses} />
      )}
      {title}
    </Button>
  );
}

export default IconTableButton;
