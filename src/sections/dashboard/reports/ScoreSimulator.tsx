import { Box, Checkbox } from '@mui/material';
import React from 'react';

import {
  CardWithContainer,
  CommonButton,
  Image,
  Text,
} from '../../../components';
import { ICONS } from '../../../utils';

function ScoreSimulator() {
  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-[40px]'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text
              title='Credit Score Simulator'
              classes='!text-2xl md:!text-[32px] !font-semibold !tracking-[0px]'
            />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title={`Whether you are developing a plan to improve your score, planning to finance a big purchase, or just wondering "What if?" 
              our Credit Score Simulator can help you analyze how your actions will impact your score. After you input the financial activity you are considering, 
              the AIIDPRO Credit Score Simulator will analyze your financial information and determine whether your score is likely to go up or down. 
              It will also give you the range by which your score might change. Armed with this information, you'll be ready to make smart decisions about managing your credit.`}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        </Box>
        <CardWithContainer classes=' !px-8 md:px-8' bg='gray' aos>
          <Box className='flex flex-col gap-8'>
            <Box className='flex flex-col gap-4'>
              <Text
                title={`Interactive tools such as the credit score simulator are made available to you as self help tools for your independent, personal use. 
              AIIDPRO does not represent or guarantee their accuracy or their applicability to your circumstances, or that they will help you raise your credit score, 
              or establish or re-build good credit, or improve your credit record, credit history or credit rating.`}
                kind='comment'
                classes='!text-gray-500'
              />
              <Text
                title={`Please be aware the information displayed when using the simulator is based on point-in-time data, 
              and may not necessarily be representative of recent occurrences (such as bankruptcy, foreclosure, etc.) 
              that may potentially negatively impact your score.`}
                kind='comment'
                classes='!text-gray-500'
              />
              <Text
                title={`AIIDPRO is not (1) a credit repair organizations, and (2) can not provide you with advice or assistance in improving your credit report, 
              credit history or credit rating. The interactive tool available to you is provided by TransUnion Interactive®, which is not affiliated with AIIDPRO. 
              Please see the information included in your membership agreement.`}
                kind='comment'
                classes='!text-gray-500'
              />
              <Text
                title='I have read and understand the above credit score simulator disclaimer.'
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
            <Box className='flex flex-row gap-3 items-start md:items-center'>
              <Checkbox
                className='!p-0'
                icon={
                  <Image
                    source={ICONS.unCheckBox}
                    classes='!min-w-[26px] !min-h-[26px]'
                  />
                }
                checkedIcon={
                  <Image
                    source={ICONS.checkBox}
                    classes='!min-w-[26px] !min-h-[26px]'
                  />
                }
              />
              <Text
                title='I have read and understand the above credit score simulator disclaimer.'
                kind='content'
                classes='!text-gray-500'
              />
            </Box>
            <Box className='w-full'>
              <CommonButton
                title='Next'
                kind='red'
                classes='md:!w-[336px] md:!text-base md:!px-[150px] !h-fit !py-4'
                onAction={() => {}}
              />
            </Box>
          </Box>
        </CardWithContainer>
      </Box>
    </CardWithContainer>
  );
}

export default ScoreSimulator;
