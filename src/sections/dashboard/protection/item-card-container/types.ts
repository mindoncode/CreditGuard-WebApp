import React from 'react';

export interface TItemCardContainerProps {
  className?: string;
  children?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface TDetailTabContainerProps {
  title: string;
  className?: string;
  children?: React.ReactNode;
  active?: boolean;
  onClose?: () => void;
}
