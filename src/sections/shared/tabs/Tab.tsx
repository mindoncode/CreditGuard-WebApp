import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import * as React from 'react';

import { COLORS } from '../../../utils';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
interface BasicTabPanelProps {
  children1?: React.ReactNode;
  children2?: React.ReactNode;
  children3?: React.ReactNode;
  heading1?: string;
  heading2?: string;
  heading3?: string;
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs(props: BasicTabPanelProps) {
  const [value, setValue] = React.useState(0);
  const { children1, children2, children3, heading1, heading2, heading3 } =
    props;

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box>
        <Tabs
          value={value}
          onChange={handleChange}
          className='!shadow-[inset_0_-2px_0_#E5E5E5] lg:w-fit'
          aria-label='basic tabs example'
          sx={{
            '.Mui-selected': {
              color: `${COLORS.gray800} !important`,
              fontWeight: '500 !important',
            },
          }}
        >
          <Tab
            label={heading1}
            {...a11yProps(0)}
            className='!text-sm !font-normal !py-6 !mr-8 lg:min-w-[90px] !min-w-fit'
          />
          <Tab
            label={heading2}
            {...a11yProps(1)}
            className='!text-sm !font-normal !py-6 !mr-8 lg:min-w-[90px] !min-w-fit'
          />
          <Tab
            label={heading3}
            {...a11yProps(2)}
            className='!text-sm !font-normal !py-6 md:min-w-[90px] !min-w-fit'
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        {children1}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {children2}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        {children3}
      </CustomTabPanel>
    </Box>
  );
}
