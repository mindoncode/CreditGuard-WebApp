import { Box } from '@mui/material';
import React from 'react';

import { Image, Text } from '../../../../components';
import { ICONS } from '../../../../utils';

function StepStatusMarker(props: any) {
  const { step, stepStatus } = props;
  return (
    <Box className='flex flex-col items-center relative'>
      {stepStatus >= step ? (
        <Image
          classes='min-w-10 min-h-10'
          source={stepStatus === step ? ICONS.stepUnchecked : ICONS.stepChecked}
        />
      ) : (
        <Box className='w-10 h-10 flex flex-col justify-center items-center border rounded-full border-white-40 text-white'>
          <Text title={step} />
        </Box>
      )}
    </Box>
  );
}
export default StepStatusMarker;
