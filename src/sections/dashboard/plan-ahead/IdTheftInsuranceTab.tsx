import { Box, Divider, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import { CardWithContainer, Image, Text } from '../../../components';
import SubText from '../../../components/SubText';
import useAuth from '../../../hooks/useAuth';
import { IMAGES } from '../../../utils';

function IdTheftInsuranceTab() {
  const { userData } = useAuth();
  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text title='ID Theft Insurance' kind='title1' />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title={`You prepare for the unexpected by purchasing protection for your car and home. Just like a car accident, identity theft can come out of nowhere and threaten your financial future. Identity theft coverage* from AIIDPRO offers you protection against one of the nation's fastest growing crimes, giving you confidence that your financial future is secure.`}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='How identity theft coverage protects your identity'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='Identity theft coverage reimburses victims of identity theft for certain financial damages that occur as the result of a stolen identity event. Not all companies cover the same types of damages, so it pays to look closely at the benefits.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='A AIIDPRO policy includes:'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Box className='flex flex-col pl-2'>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Replacement of funds stolen by electronic funds transfer'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Replacement of lost wages'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Approved lawyers fees'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Text
                  title='Reasonable and necessary expenses associated with ID restoration'
                  kind='comment'
                  classes='!text-gray-500 flex-1'
                />
              </Box>
            </Box>
            <Typography
              component='span'
              className='!text-base !text-gray-500 break-words !-tracking-[0.1px]'
            >
              Insurance Policy for PRIMARY MEMBER ONLY. For information about
              insurance for other family members, please see the
              <Link to='https://www.identityiq.com/'>
                <SubText
                  title='Family Protection'
                  kind='comment'
                  classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px]'
                />
              </Link>
              page
            </Typography>
            <Box className='flex border-[8px] md:border-[24px] border-red-500  flex-col  items-center'>
              <Box className='flex flex-col bg-red-500 pt-6 pb-8 px-6 md:p-0 w-[256px] h-[130px]  md:w-[543px] md:h-[177px] items-center mx-auto justify-center gap-1'>
                <Text
                  title='CERTIFICATE'
                  kind='lgTitle'
                  classes='!text-white'
                />
                <Text
                  title='Identity theft insurance'
                  classes='!text-white !font-light'
                  kind='caption1'
                />
              </Box>
              <Box className='flex flex-col w-[272px] lg:h-[115px] items-center mt-20 mb-[56px]'>
                <Text
                  title={`${userData?.firstName} ${userData?.lastName}`}
                  kind='subtitle'
                  classes='!font-semibold !mb-2'
                />
                <Divider className='w-full !border-gray-500 !mb-4' />
                <Typography
                  component='span'
                  className='!text-base lg:!text-lg !text-gray-500 break-all !-tracking-[0.1px]'
                >
                  Insurance Amount:
                  <SubText
                    title='$1,000,000'
                    classes='!ml-1 !text-gray-900 !font-semibold !text-base md:!text-lg !-tracking-[0.2px]'
                  />
                </Typography>
                <Typography
                  component='span'
                  className='!text-base lg:!text-lg !text-gray-500 break-all !-tracking-[0.1px]'
                >
                  Deductible:
                  <SubText
                    title='$0'
                    classes='!ml-1 !text-gray-900 !font-semibold !text-base md:!text-lg !-tracking-[0.1px]'
                  />
                </Typography>
              </Box>
              <Box className='flex  mx-2 md:mx-0 xl:w-[960px] !bg-gray-900 mb-10'>
                <Box className='flex flex-col !px-4 !py-8 md:!p-8 items-center justify-center'>
                  <Box className='flex w-full md:justify-center'>
                    <Text
                      title='Coverage'
                      kind='title1'
                      classes='!text-white'
                    />
                  </Box>
                  <Box className='flex flex-col mt-6 pl-3'>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Replacement of funds stolen by electronic funds transfer (principal amount exclusive of interest and fees).'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Lost wages up to $1,500/week for a maximum of 5 weeks.'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Fees for hiring approved lawyers to defend you against creditors or collection agencies for non-payment as a result of a stolen identity event.'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Reasonable and necessary costs such as refiling applications for loans, grants, or other credit instruments, amending or rectifying records, notarizing affidavits or similar documents, long distance phone calls and postage, etc.'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Coverage will remain in effect while a member of AIIDPRO Secure Max. To verify coverage or report a claim, call 877-875-IDIQ(4347).'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                    <Box className='flex flex-row gap-3 items-start'>
                      <Box className='w-1 h-1 rounded-full bg-white-70 mt-3' />
                      <Text
                        title='Underwritten by AIG.'
                        classes='!text-white-70 !text-lg !flex-1'
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Image
                source={IMAGES.certificateLogo}
                classes='w-[200px] h-[20px] mb-[58px] md:mb-[50px] '
              />
            </Box>
            <Typography
              component='span'
              className='!text-base !text-gray-500 break-words !-tracking-[0.1px]'
            >
              For complete details about your identity theft insurance policy,
              please review the
              <Link to='#'>
                <SubText
                  title='policy details'
                  kind='comment'
                  classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px]'
                />
              </Link>
              and if you still have questions, please call AIIDPRO Customer
              Service at 877-875-IDIQ(4347).
            </Typography>
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What is not covered?'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='Identity theft coverage from AIIDPRO does not include: lost business profits, loss of business and direct losses as a result of identity theft.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='Steps to making your coverage claim'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='AIIDPRO has your back if your wallet or purse is lost or stolen. Simply call AIIDPRO Customer Service toll-free at to be connected with one of our Fair Credit Reporting Act (FCRA) Certified Fraud Restoration Specialists to assess your case. Your Fraud Restoration Specialist will:'
              kind='comment'
              classes='!text-gray-500 hidden md:flex'
            />
            <Box className='flex flex-col'>
              <Text
                title='1. Open a Fraud Restoration Case'
                kind='comment'
                classes='!ml-2 !font-semibold !text-gray-900'
              />
              <Text
                title={`Realizing you have become a victim of identity theft can be frightening, but the recovery process doesn't have to be. To get started, simply call AIIDPRO Customer Service at 877-875-IDIQ(4347), and you will be connected with an expert Fraud Restoration Specialist who will open a case and begin the process of reclaiming your identity.`}
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
            <Box className='flex flex-col'>
              <Text
                title='2. File a claim'
                kind='comment'
                classes='!ml-2 !font-semibold !text-gray-900'
              />
              <Text
                title='Your AIIDPRO Fraud Restoration Specialist will walk you through how to file an insurance claim and help guide you through additional steps needed or record keeping you should do.'
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
            <Box className='flex flex-col'>
              <Text
                title='3. Work with a Fraud Restoration Specialist'
                kind='comment'
                classes='!ml-2 !font-semibold !text-gray-900'
              />
              <Text
                title='Once your case is filed, your AIIDPRO Fraud Restoration Specialist will quickly verify your claim and then work with you to help resolve the case. He or she can explain your rights as a victim, educate you on the recovery process, obtain additional needed information, provide you with the proper forms and instructions for your state and more. You can rest secure knowing you have someone to help you through each step of restoring your credit and getting your financial future back on track'
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default IdTheftInsuranceTab;
