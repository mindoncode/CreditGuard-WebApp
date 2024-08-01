import { Typography } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React from 'react';

import { AnyObject } from '../types';

const TextPropTypes = {
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  kind: PropTypes.oneOf([
    'xlTitle',
    'lgTitle',
    'title',
    'title1',
    'subtitle',
    'subtitle1',
    'subtitle2',
    'subtitle3',
    'subtitle4',
    'caption',
    'caption1',
    'comment',
    'content',
    'subtitle-bold',
    'caption-normal',
    'tableComment',
    'tableContent',
  ]),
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
  increase: PropTypes.oneOf([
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
  classes: PropTypes.string,
};
type Props = InferProps<typeof TextPropTypes> | AnyObject;

function Text(props: Props) {
  const { title, kind = '', reduce = '', increase = '', classes = '' } = props;

  const style = (sKind: string) => {
    switch (sKind) {
      case 'xlTitle':
        return '!text-[44px] !leading-[54.56px] md:!text-[64px] !font-bold md:!leading-[79.36px]  !-tracking-[0.01em]';
      case 'lgTitle':
        return '!text-[32px] md:!text-[50px] !font-bold !leading-[42px] md:!leading-[65px] !-tracking-[0.3px] md:!-tracking-[0.01em]';
      case 'title':
        return ' !text-[32px] !font-semibold !leading-[44px]';
      case 'title1':
        return '!text-2xl md:!text-[32px] !font-semibold !leading-[34px] md:!leading-[44.8px] !tracking-[0.03px]';
      case 'subtitle':
        return '!text-xl md:!text-[24px] md:!leading-[33.6px]   !font-semibold';
      case 'subtitle1':
        return ' !text-2xl !font-semibold !leading-[33.6px] !tracking-[0.02px]';
      case 'subtitle2':
        return '!text-[20px] md:!text-2xl !font-semibold !leading-[27.6px] md:!leading-[33.6px] !tracking-[0.02px]';
      case 'subtitle5':
        return '!text-lg md:!text-2xl !font-semibold !leading-[25.2px] !tracking-[0.02px] md:!leading-[33.6px]';
      case 'subtitle-bold':
        return '!text-2xl !font-bold';
      case 'subtitle3':
        return '!text-xl !leading-[24.8px] !-tracking-[0.01em]';
      case 'subtitle4':
        return '!text-lg md:!text-xl !leading-[24.8px] !-tracking-[0.01em]';
      case 'caption':
        return '!text-lg !font-semibold !leading-[25.2px] !tracking-[0.02px]';
      case 'caption-normal':
        return '!text-lg';
      case 'caption1':
        return '!text-lg !leading-[25.2px] ';
      case 'comment':
        return '!text-base !leading-[24px] ';
      case 'content':
        return '!text-sm !leading-[19.6px]';
      case 'tableComment':
        return 'md:!text-base !text-sm';
      case 'tableContent':
        return 'md:!text-sm !text-xs';
      default:
        return 'text-sm';
    }
  };

  const letterReduce = () => {
    switch (reduce) {
      case '50':
        return '!-tracking-[0.5px]';
      case '2xl':
        return '!-tracking-[0.24px]';
      case 'xl':
        return '!-tracking-[0.24px]';
      case 'lg':
        return '!-tracking-[0.18px]';
      case 'base':
        return '!-tracking-[0.16px]';
      case 'sm':
        return '!-tracking-[0.14px]';
      case 'xs':
        return '!-tracking-[0.12px]';
      case '0':
        return '!tracking-[0px]';
      default:
        return '';
    }
  };
  const letterIncrease = () => {
    switch (increase) {
      case '50':
        return '!tracking-[0.5px]';
      case '2xl':
        return '!tracking-[0.24px]';
      case 'xl':
        return '!tracking-[0.24px]';
      case 'lg':
        return '!tracking-[0.18px]';
      case 'base':
        return '!tracking-[0.16px]';
      case 'sm':
        return '!tracking-[0.14px]';
      case 'xs':
        return '!tracking-[0.12px]';
      case '0':
        return '!tracking-[0px]';
      default:
        return '';
    }
  };

  if (kind === 'tableComment' || kind === 'tableContent') {
    return (
      <Typography
        className={`${style(kind)} ${classes} ${letterReduce()} ${letterIncrease()}`}
        sx={{ wordBreak: 'break-word' }}
      >
        {title}
      </Typography>
    );
  }

  return (
    <Typography
      className={`${style(kind)} ${classes} ${letterReduce()} ${letterIncrease()}`}
    >
      {title}
    </Typography>
  );
}

export default Text;
