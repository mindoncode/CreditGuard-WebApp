import React from 'react';

export type Props = {
  source: any;
  classes?: string;
};

function Image({ source, classes = '' }: Props) {
  return <img src={source} alt='img' className={`${classes}`} />;
}

export default Image;
