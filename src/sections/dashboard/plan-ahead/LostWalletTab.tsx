import { Box } from '@mui/material';
import React from 'react';

import { CardWithContainer, Text } from '../../../components';
import CommonButtonBase from '../../../components/CommonButtonBase';

function LostWalletTab() {
  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Lost Wallet Protection'
              classes='!text-2xl md:!text-[32px] !font-semibold !tracking-[0px]'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Losing your purse or wallet is enough of a headache without worrying that it will lead to a stolen identity. AIIDPRO recommends recording your information in a secure location in case you ever need it.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='Information to include'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='Any card that contains personal information or information that could be used to access your financial assets should be included, such as:'
              kind='comment'
              classes='!text-gray-500'
            />
            <Box className='flex flex-col pl-2'>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Credit cards'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Retail charge cards'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Bank ATM/debit cards'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title={`Passports and driver's licenses`}
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Health and auto insurance cards'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Social Security card'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Medicare/Medicaid cards'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
            </Box>
          </Box>
          <Box className='flex'>
            <CommonButtonBase
              title='Lost Wallet Form'
              kind='red'
              classes='!h-14 md:!w-[315px] !font-light'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title={`AIIDPRO's Lost Wallet Protection helps you organize information from your cards, so you can cancel your cards before identity thieves access your financial assets. Your sensitive information is then available to you when you login to your account. AIIDPRO is also there to assist you in the event of loss by walking you through the restoration process.`}
            kind='comment'
            classes='!text-gray-500'
          />
          <Text
            title={`Our Lost Wallet Protection Form can be accessed to the right. Simply fill out the information, print it out, and store it in a secure location. We hope you'll never need it, but you can rest assured knowing you've taken an important step in protecting your financial future. This form also saves to your secure account.`}
            kind='comment'
            classes='!text-gray-500'
          />
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='Steps to take after filling out the form'
            kind='caption'
            classes='!font-semibold'
          />
          <Text
            title={`After you've filled out the form, print a copy and keep it in a very secure place, such as a safe or safe deposit box. In addition to helping you cancel your cards if your wallet is lost or stolen, the form will be useful in replacing your cards as well.`}
            kind='comment'
            classes='!text-gray-500'
          />
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What to do if your wallet or purse is lost or stolen'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='AIIDPRO has your back if your wallet or purse is lost or stolen. Simply call AIIDPRO Customer Service toll-free at to be connected with one of our Fair Credit Reporting Act (FCRA) Certified Fraud Restoration Specialists to assess your case. Your Fraud Restoration Specialist will:'
              kind='comment'
              classes='!text-gray-500'
            />
            <Box className='flex flex-col pl-2'>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Help you contact the issuers of your bank debit card, credit card, retail charge card or other documents to cancel and replace them'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Assist you with completing any required paperwork involved with cancellation or replacement'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Guide you through the process of filing police reports or fraud affidavits if the wallet was stolen'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
            </Box>
            <Text
              title='Your Fraud Restoration Specialist is permanently assigned to your case and will be available for ongoing assistance. While our specialists will make every effort to handle as much as possible, some states require your active involvement in replacing lost documents.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default LostWalletTab;
