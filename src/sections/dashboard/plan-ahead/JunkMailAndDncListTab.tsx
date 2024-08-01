import { Box, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import { CardWithContainer, Text } from '../../../components';
import SubText from '../../../components/SubText';

function JunkMailAndDncListTab() {
  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Junk Mail Opt Out & Do Not Call List'
              classes='!text-2xl md:!text-[32px] !font-semibold !tracking-[0px]'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Protecting your identity begins with protecting your privacy. You can stay a step ahead of identity thieves, and save yourself the headache of unsolicited phone calls and junk mail, by placing your number on the Do Not Call List and opting out of mailing lists.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title={`Identity thieves thrive by targeting consumers who do not protect their private information. Even if you believe you are prepared - you don't provide private information online and keep personal documents secure - you can become a victim. Identity thieves frequently acquire personal information via pre-approved credit card offers and other junk mail sent to homes.`}
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='Removing your private information from telemarketer and junk mail lists enables you to take control of your identity by limiting the exposure of your private information. It takes only minutes to complete the following:'
              kind='comment'
              classes='!text-gray-500'
            />
            <Box className='flex flex-col pl-2 !mt-2'>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Typography
                  component='span'
                  className='!text-base !text-gray-500 break-all !-tracking-[0.1px] !break-normal flex-1'
                >
                  Visit
                  <Link to='https://www.donotcall.gov/'>
                    <SubText
                      title='www.donotcall.gov'
                      kind='comment'
                      classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px] !break-normal'
                    />
                  </Link>
                  to remove your telephone number(s) from telemarketers&apos;
                  lists.
                </Typography>
              </Box>
              <Box className='flex flex-row gap-3 md:items-center'>
                <Box className='w-1 h-1 rounded-full bg-gray-500 mt-2 md:mt-0' />
                <Typography
                  component='span'
                  className='!text-base !text-gray-500 break-all !-tracking-[0.1px] !break-normal flex-1'
                >
                  Visit
                  <Link to='https://www.donotcall.gov/'>
                    <SubText
                      title='www.optoutprescreen.com'
                      kind='comment'
                      classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px] !break-normal'
                    />
                  </Link>
                  to prohibit companies from sending you unsolicited credit and
                  insurance offers.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className='flex flex-col gap-4'>
          <Text
            title='What are the Do Not Call and junk mail prescreen opt out lists?'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='The Do Not Call List is a national registry of phone numbers. By law, telemarketers that are not charities or non-profit entities are not allowed to call any person on the list. Both home and cell phone numbers are eligible for inclusion on the Do Not Call List. Numbers become active in the registry within 31 days of submission.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title='To help limit the amount of junk mail you receive, consumers can use the junk mail prescreen opt out. Adding your address to the junk mail prescreen opt out prohibits companies from sending you unsolicited credit and insurance offers. Consumers who use the prescreen opt out will not receive offers for pre-approved credit cards or any other credit offers. These pre-approved offers often contain private information garnered by various companies.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
        <Box className='flex flex-col gap-4'>
          <Text
            title='How opting out will help protect you'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Text
              title='Identity thieves use many different techniques to target your personal information. By limiting access to personal information such as your phone number, name and address, you decrease the chances of your personal information being misused. The less you allow your personal information to be exposed, the safer you are.'
              kind='comment'
              classes='!text-gray-500'
            />
            <Text
              title={`Additionally, placing your phone number(s) on the Do Not Call List and adding yourself to the prescreen opt out list will limit the amount of direct mailing offers you receive. Identity thieves have been known to dig through victims' trashcans to find any mail that contains private information. Adding your name to the prescreen opt out list prohibits companies from sending the mail in the first place, keeping your identity from falling in the wrong hands.`}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
        <Box className='flex flex-col gap-4'>
          <Text
            title='How to register'
            kind='caption'
            classes='!font-semibold'
          />
          <Box className='flex flex-col gap-4'>
            <Typography
              component='span'
              className='!text-base !text-gray-500 break-all !-tracking-[0.1px] !break-normal'
            >
              To register your phone number(s) in the National Do Not Call
              Registry, go to
              <Link to='https://www.donotcall.gov/'>
                <SubText
                  title=' www.donotcall.gov'
                  kind='comment'
                  classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px] !break-normal'
                />
              </Link>
              and follow the on-site directions. Once your phone number is
              registered, you should stop receiving phone calls from commercial
              companies within 31 days. If the calls persist, consumers can file
              a complaint on the same website.
            </Typography>
            <Typography
              component='span'
              className='!text-base !text-gray-500 break-all !-tracking-[0.1px] !break-normal'
            >
              To opt out of direct mailing campaigns and limit the amount of
              junk mail containing your personal information, visit
              <Link to='https://www.optoutprescreen.com/'>
                <SubText
                  title=' www.optoutprescreen.com.'
                  kind='comment'
                  classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px] !break-normal'
                />
              </Link>
              You can opt out of receiving credit offers for five years or
              permanently. The five-year option can be completed electronically
              by using the online form provided. To opt out of credit offers
              permanently, mail in the permanent opt out election form, which is
              also available on the website.
            </Typography>
            <Typography
              component='span'
              className='!text-base !text-gray-500 break-all !-tracking-[0.1px] !break-normal'
            >
              To learn more about substantially reducing the amount of junk mail
              you receive and how you can better keep your private information
              private, visit the
              <Link to='https://privacyrights.org/'>
                <SubText
                  title='PrivacyRights.org '
                  kind='comment'
                  classes='!mx-1 !text-gray-500 underline !-tracking-[0.1px] !break-normal'
                />
              </Link>
              website. Remember, the Do Not Call List and junk mail prescreen
              opt outs are only one step of taking control of your identity.
              Constantly be alert for disclosure notices and other opt-out
              opportunities. More and more companies are realizing that privacy
              safeguards are good business. Never be afraid to ask how your
              personal information will be used by a company or organization.
            </Typography>
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default JunkMailAndDncListTab;
