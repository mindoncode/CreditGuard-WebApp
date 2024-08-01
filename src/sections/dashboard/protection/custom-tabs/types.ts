export interface TTabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface TCardListItem {
  icon?: string;
  title: string;
  value?: string;
  detail?: string;
  dataField?: string;
  description?: string;
  detailAlways?: string;
  hideCheckIcon?: boolean;
  addBtnTitle?: string;
  onAddBtn?: DetailTabList;
  onClickItem?: DetailTabList;
  formData?: any;
}

export const enum DetailTabList {
  dark = 'dark',
  darkProtection = 'darkProtection',
  family = 'family',
  familyProtection = 'familyProtection',
}
