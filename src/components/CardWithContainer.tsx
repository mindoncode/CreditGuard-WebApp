import { Card } from '@mui/material';
import React from 'react';

export type Props = {
  bg?: 'white' | 'gray' | 'dark';
  classes?: string;
  aos?: boolean;
  children?: any;
};

function CardWithContainer(props: Props) {
  const { bg = 'white', aos = false, classes = '', children } = props;

  const getBg = () => {
    switch (bg) {
      case 'dark':
        return '!bg-gray-900';
      case 'gray':
        return '!bg-gray-50';
      default:
        return 'bg-white';
    }
  };

  return (
    <Card
      variant='outlined'
      data-aos={aos ? 'fade-up' : ''}
      className={`
        !rounded-3xl px-4 md:px-8 py-8 flex flex-col gap-4 relative !border-none
        ${getBg()} ${classes}
      `}
    >
      {children}
    </Card>
  );
}

export default CardWithContainer;
