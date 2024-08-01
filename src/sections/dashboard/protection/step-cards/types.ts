import React from 'react';

export type TFirstCardItemProps = {
  icon?: string;
  title: string;
  checked: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};
export type TSecondCardItemProps = {
  title: string;
  checked: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};
export type TThirdCardItemProps = {
  title: string;
  checked: boolean;
  hideCheckIcon?: boolean;
  detail?: string;
  description?: string;
  onClick?: () => void;
  addBtnTitle?: string;
  onAdd?: () => void;
  children?: React.ReactNode;
};
export type TDarkCardItemProps = {
  title: string;
  checked: boolean;
  hideCheckIcon?: boolean;
  detail?: string;
  description?: string;
  onClick?: () => void;
  addBtnTitle?: string;
  onAdd?: () => void;
  children?: React.ReactNode;
  containerClassName?: string;
};
export type TActionCardItemProps = {
  icon?: string;
  title: string;
  checked: boolean;
  detail?: string;
  description?: string;
  onClick?: () => void;
  addTitle?: string;
  onAdd?: () => void;
  children?: React.ReactNode;
};

export type InformationCardItemProps = {
  className?: string;
  children?: React.ReactNode;
};
