import { Box } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import { Text } from '../../components';
import Section from '../../components/Section';

function Footer() {
  return (
    <Section bg='gray' classes='h-[134px]' containerClasses='border-t'>
      <Box className='flex flex-col items-center gap-8 m-auto'>
        <Box className='flex justify-center md:gap-12 gap-8'>
          <Link to='#'>
            <Text kind='content' classes='text-gray-500' title='Terms of Use' />
          </Link>
          <Link to='#'>
            <Text
              kind='content'
              classes='text-gray-500'
              title='Privacy Policy'
            />
          </Link>
          <Link to='#'>
            <Text kind='content' classes='text-gray-500' title='Contact Us' />
          </Link>
        </Box>
        <Text
          kind='content'
          classes='hidden md:flex text-gray-500 !text-xs'
          title='© 2024 AIIDPRO.com - All Rights Reserved'
        />
        <Text
          classes='flex md:hidden text-gray-500 !text-xs'
          title='© 2024 AIIDPRO.com - All Rights Reserved'
        />
      </Box>
    </Section>
  );
}

export default Footer;
