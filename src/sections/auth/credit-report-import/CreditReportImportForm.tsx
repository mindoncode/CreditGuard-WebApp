import { LoadingButton } from '@mui/lab';
import { Box, FormControlLabel, Radio, RadioGroup, Stack } from '@mui/material';
import React, { useState } from 'react';

import { Image, Text } from '../../../components';
import { ICONS } from '../../../utils';

interface ICreditReportImport {
  handleSkip: () => void;
}
export default function CreditReportImportForm({
  handleSkip,
}: ICreditReportImport) {
  const [selectedApprovel, setSelectedApprovel] = useState('Allow');
  const [isError, setIsError] = useState(false);

  const onSubmit = async () => {
    if (selectedApprovel !== 'Allow') {
      setIsError(true);
      return;
    }
    try {
      handleSkip();
    } catch (error) {
      /* empty */
    }
  };

  return (
    <>
      <Box className='flex flex-col !mb-4'>
        <Text title='Allow an AI Advisor' kind='subtitle2' classes='' />
        <Text title='to analyze your credit reports?' kind='subtitle2' />
      </Box>

      <Stack spacing={3}>
        {isError && (
          <Box className='flex flex-row !bg-white rounded-2xl gap-[10px] p-4 mt-4'>
            <Image source={ICONS.triangleExcalmationRed} classes='w-6 h-6' />
            <Text
              title='The AI Advisor offers bespoke advice only with report analysis.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        )}
        <Box className='flex flex-col gap-4 !mt-8 !mb-[38px]'>
          <RadioGroup
            aria-labelledby='demo-radio-buttons-group-label'
            defaultValue='level'
            name='level'
            className='flex gap-4'
          >
            {['Allow', 'Do not allow'].map((item, index) => (
              <FormControlLabel
                key={`${`key${index}`}`}
                className={`!m-0 w-full border cursor-pointer ${selectedApprovel === item ? 'border-green-500' : 'border-gray-100'}  h-[56px]  !p-4 rounded-lg`}
                sx={{
                  color: 'red',
                  '&.Mui-checked': {
                    color: 'green',
                  },
                }}
                value={item}
                onChange={() => {
                  setSelectedApprovel(item);
                  setIsError(false);
                }}
                control={
                  <Radio
                    checked={selectedApprovel === item}
                    icon={<Image source={ICONS.unchecked} classes='w-6 h-6' />}
                    checkedIcon={
                      <Image source={ICONS.check} classes='w-6 h-6' />
                    }
                    className='!-mt-[1px] !p-0'
                  />
                }
                label={<Text classes='!ml-3 text-gray-500' title={item} />}
              />
            ))}
          </RadioGroup>
        </Box>
      </Stack>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <LoadingButton
            size='large'
            variant='contained'
            onClick={onSubmit}
            sx={{ minWidth: '207px', minHeight: '56px' }}
          >
            Next
          </LoadingButton>
        </Box>
      </Box>
    </>
  );
}
