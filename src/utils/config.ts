import { PATH_DASHBOARD } from '../routes/paths';

export const HEADER = {
  MOBILE_HEIGHT: 105,
  DESKTOP_HEIGHT: 105,
};
export const AIIDPROHEADER = {
  HEIGHT: 80,
};

export const NAVBAR = {
  DASHBOARD_WIDTH: 340,
};

export const ICON = {
  NAVBAR_ITEM: 22,
  NAVBAR_ITEM_HORIZONTAL: 20,
};

export const NAV_MENU = [
  { text: 'Dashboard', link: PATH_DASHBOARD.general.home },
  { text: 'Reports', link: PATH_DASHBOARD.general.reports },
  { text: 'Monitoring', link: PATH_DASHBOARD.general.monitoring },
  { text: 'Plan Ahead', link: PATH_DASHBOARD.general.planAhead },
  {
    text: 'AI Advisor',
    link: PATH_DASHBOARD.general.advisor,
  },
];

export const AIIDPRORECOVERY_NAV_MENU = [
  { text: 'Home', link: '' },
  { text: 'Identity Protection', link: '' },
  { text: 'How It Works', link: '' },
  { text: 'Our Plans', link: '' },
  {
    text: 'Stories',
    link: '',
  },
  {
    text: 'About Us',
    link: '',
  },
];
export const AIIDPRORESOLUTIONS_NAV_MENU = [
  { text: 'Home', link: '' },
  { text: 'Identity Protection', link: '' },
  { text: 'How It Works', link: '' },
  { text: 'Our Plans', link: '' },
  {
    text: 'Stories',
    link: '',
  },
  {
    text: 'About Us',
    link: '',
  },
  {
    text: 'Contact Us',
    link: '',
  },
];
