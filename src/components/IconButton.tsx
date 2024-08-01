import { Button } from '@mui/base';
import { SvgIcon } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';
import Image from './Image';
import Text from './Text';

const IconButtonPropTypes = {
  icon: PropTypes.any.isRequired,
  svg: PropTypes.any,
  title: PropTypes.string,
  classes: PropTypes.string,
  iconClasses: PropTypes.string,
  titleClasses: PropTypes.string,
  svgClasses: PropTypes.string,
  disabled: PropTypes.bool,
  reduce: PropTypes.oneOf([
    '50',
    '2xl',
    'xl',
    'lg',
    'base',
    'sm',
    'xs',
    '0',
    '',
  ]),
  onAction: PropTypes.func,
};
type Props = InferProps<typeof IconButtonPropTypes> | AnyObject;

function IconButton(props: Props) {
  const {
    icon,
    svg,
    title = '',
    classes = '',
    iconClasses = '',
    svgClasses = '',
    titleClasses = '',
    reduce = '',
    onAction,
    disabled,
  } = props;

  return (
    <Button
      className={`
        flex justify-center items-center
        ${title ? 'rounded-2xl' : 'rounded-full'} ${classes}
      `}
      onClick={() => onAction()}
      disabled={disabled}
    >
      {!svg && <Image source={icon} classes={iconClasses} />}
      {svg && <SvgIcon className={svgClasses}>{svg}</SvgIcon>}
      {title && (
        <Text
          kind='content'
          classes={titleClasses}
          title={title}
          reduce={reduce}
        />
      )}
    </Button>
  );
}

export default IconButton;
