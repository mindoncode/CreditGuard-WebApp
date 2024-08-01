import { Box } from '@mui/material';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import React from 'react';

import { COLORS } from '../../../../utils';
import { PlanType } from '../../../../utils/stripe';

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

const useStyles = makeStyles({
  customClass: {
    // Add your custom styles here
    padding: 8,
    height: 71,
    borderRadius: 24,
    border: `1px solid ${COLORS.gray100}`,
  },
});

function PricingToggleButtonGroup({ type, setType }: any) {
  const classes = useStyles();

  const handleButtonClick = (value: string) => {
    if (type === value) {
      return;
    }
    setType(value);
  };

  return (
    <Box sx={{ display: 'inline-flex' }}>
      <StyledButtonGroup
        className={classes.customClass}
        variant='contained'
        color='primary'
        aria-label='pricing-toggle-button-group'
      >
        <Button
          onClick={() => handleButtonClick(PlanType.GENERAL)}
          sx={{
            p: '14px 24px',
            backgroundColor: type === PlanType.GENERAL ? 'black' : 'inherit',
            color: type === PlanType.GENERAL ? 'white' : 'inherit',
            '&:hover': {
              color: 'white',
              bgcolor: 'grey.200',
            },
          }}
          className='!rounded-3xl !text-lg h-[55px]'
        >
          General
        </Button>
        <Button
          sx={{
            p: '14px 24px',
            backgroundColor: type === PlanType.AI_ONLY ? 'black' : 'inherit',
            color: type === PlanType.AI_ONLY ? 'white' : 'inherit',
            '&:hover': {
              bgcolor: 'grey.200',
              color: 'white',
            },
          }}
          className='!rounded-3xl !text-lg'
          onClick={() => handleButtonClick(PlanType.AI_ONLY)}
        >
          AI-Only Packages
        </Button>
      </StyledButtonGroup>
    </Box>
  );
}

export default PricingToggleButtonGroup;
