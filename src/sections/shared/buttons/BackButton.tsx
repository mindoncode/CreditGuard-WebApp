import { Button, styled } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnyObject } from 'yup/lib/types';

const CustomBackButton = styled(Button)(({ theme }: AnyObject) => ({
  backgroundColor: 'transparent',
  color: theme.palette.text.secondary,
  minHeight: 0,
  minWidth: 0,
  padding: 0,
  '&:hover': {
    backgroundColor: 'transparent',
  },
  '&:active': {
    backgroundColor: 'transparent',
  },
  '&:focus': {
    backgroundColor: 'transparent',
  },
}));

function BackButton({ link }: AnyObject) {
  const navigate = useNavigate();

  const goToLink = () => {
    navigate(link);
  };
  return (
    <CustomBackButton
      disableRipple
      startIcon={
        <svg
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M13.9998 16.7508C13.8078 16.7508 13.6157 16.6778 13.4697 16.5308L9.46975 12.5308C9.17675 12.2378 9.17675 11.7628 9.46975 11.4697L13.4697 7.46975C13.7628 7.17675 14.2378 7.17675 14.5308 7.46975C14.8238 7.76275 14.8238 8.23779 14.5308 8.53079L11.0608 12.0008L14.5308 15.4707C14.8238 15.7637 14.8238 16.2388 14.5308 16.5318C14.3838 16.6778 14.1918 16.7508 13.9998 16.7508Z'
            fill='#6A6969'
          />
        </svg>
      }
      onClick={goToLink}
    >
      Go Back
    </CustomBackButton>
  );
}

BackButton.propTypes = {
  link: PropTypes.string,
};

export default BackButton;
