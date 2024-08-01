import { Box } from '@mui/material';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { styled } from '@mui/material/styles';
import React from 'react';

const StyledButtonGroup = styled(ButtonGroup)({
  '& .MuiButtonGroup-grouped': {
    borderRadius: 20,
  },
  '& .MuiButtonGroup-firstButton': {
    border: 'none',
  },
  '&:hover': {
    backgroundColor: 'none',
  },
  boxShadow: 'none',
});

function OSButtonGroup({ type, setType }: any) {
  const handleButtonClick = (value: string) => {
    if (type === value) {
      return;
    }
    setType(value);
  };

  return (
    <Box
      sx={{ display: 'inline-flex' }}
      className='overflow-auto defenderFeatures'
    >
      <StyledButtonGroup
        className='p-2 h-[71px] !rounded-[24px] border border-gray-100 min-w-[446px]'
        variant='contained'
        color='primary'
        aria-label='pricing-toggle-button-group'
      >
        <Button
          onClick={() => handleButtonClick('windows')}
          sx={{
            p: '14px 24px',
            backgroundColor: type === 'windows' ? 'black' : 'inherit',
            color: type === 'windows' ? 'white' : 'inherit',
            '&:hover': {
              color: type === 'windows' ? 'white' : 'white',
              bgcolor: type === 'windows' ? 'black' : 'grey.200',
            },
            border: 'none !important',
          }}
          className='!rounded-3xl !text-lg h-[55px] w-fit'
        >
          Windows
        </Button>
        <Button
          sx={{
            p: '14px 24px',
            backgroundColor: type === 'mac-x' ? 'black' : 'inherit',
            color: type === 'mac-x' ? 'white' : 'inherit',
            '&:hover': {
              color: type === 'mac-x' ? 'white' : 'white',
              bgcolor: type === 'mac-x' ? 'black' : 'grey.200',
            },
            border: 'none !important',
          }}
          className='!rounded-3xl !text-lg h-[55px] w-fit'
          onClick={() => handleButtonClick('mac-x')}
        >
          Mac X
        </Button>
        <Button
          onClick={() => handleButtonClick('android')}
          sx={{
            p: '14px 24px',
            backgroundColor: type === 'android' ? 'black' : 'inherit',
            color: type === 'android' ? 'white' : 'inherit',
            '&:hover': {
              color: type === 'android' ? 'white' : 'white',
              bgcolor: type === 'android' ? 'black' : 'grey.200',
            },
            border: 'none !important',
          }}
          className='!rounded-3xl !text-lg h-[55px] w-fit'
        >
          Android
        </Button>
        <Button
          sx={{
            p: '14px 24px',
            backgroundColor: type === 'ios' ? 'black' : 'inherit',
            color: type === 'ios' ? 'white' : 'inherit',
            '&:hover': {
              color: type === 'ios' ? 'white' : 'white',
              bgcolor: type === 'ios' ? 'black' : 'grey.200',
            },
            border: 'none !important',
          }}
          className='!rounded-3xl !text-lg h-[55px] w-fit'
          onClick={() => handleButtonClick('ios')}
        >
          iOS
        </Button>
      </StyledButtonGroup>
    </Box>
  );
}

export default OSButtonGroup;
