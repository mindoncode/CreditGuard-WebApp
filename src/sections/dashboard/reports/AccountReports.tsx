import { Box, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import { CardWithContainer, Text } from '../../../components';
import SubText from '../../../components/SubText';

function AccountReport() {
  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Checking Account Report'
              classes='!text-2xl md:!text-[32px] !font-semibold !tracking-[0px]'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title={`Checking account fraud is a growing crime. 
            To protect your identity and financial assets, 
            it's a good idea to review your checking report every year.`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title={`Your checking account report contains checking and deposit account information, 
            including general account history, 
            check fraud incidents,  non-sufficient funds activity and other reported activity or 
            information related to your use of checking and deposit accounts.`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Typography className='text-gray-500 !text-base break-word'>
              Checking account reports are compiled and maintained by Chex
              Systems, Inc. To receive your checking account report from Chex
              Systems,
              <Link to='https://www.chexsystems.com/request-reports/consumer-disclosure'>
                <SubText
                  title='click here'
                  kind='comment'
                  classes='!inline !font-semibold underline underline-offset-2 text-green-500'
                />
              </Link>
            </Typography>
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What information is included in the report?'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title={`The purpose of checking account reports is to let financial institutions know whether 
              ]or not they should let a person open a new account. The information they examine includes:`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Box className='flex flex-col pl-2'>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Repeated account overdrafts'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Uncollected fees'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Suspected fraud'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Suspected abuse of debit card, ATM card or other tools'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
              <Box className='flex flex-row gap-3 items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500' />
                <Text
                  title='Falsified information on the application'
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What to do about a negative listing'
            kind='caption'
            classes='!font-semibold'
          />
          <Text
            title='If you find inaccurate information on your checking account report, 
            you can dispute this with Chex Systems. If they determine the information is incorrect, 
            it may be expunged from the record.'
            kind='comment'
            classes='!text-gray-500'
          />
          <Text
            title='To dispute a negative listing, submit your dispute in writing to:'
            kind='comment'
            classes='!text-gray-500'
          />
          <Box>
            <Text
              title='Chex Systems, Inc.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='7805 Hudson Road, Suite 100'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Woodbury, MN 55125'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          <Text
            title='You can also request that a personal statement of the dispute be added to your file.'
            kind='comment'
            classes='!text-gray-500'
          />
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What does it mean if my account has been flagged?'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Typography className='text-gray-500 flex-wrap !text-base gap-1'>
              If your checking account report has been flagged by Chex Systems
              for unpaid fees, overdrawn accounts, suspected fraud or any other
              reason, it is a strong indication of fraudulent activity and
              usually means your private information has been compromised. Visit
              our
              <Link to='/aiidpro/theft-recovery'>
                <SubText
                  title='AI Theft Recovery'
                  kind='comment'
                  classes='!inline !font-semibold underline underline-offset-2 text-green-500'
                />
              </Link>
              page to learn what you can do to reclaim your stolen identity.
            </Typography>
            <Text
              title='A report that contains this kind of negative information can also cause financial institutions 
              to deny you check writing rights and other requests.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default AccountReport;
