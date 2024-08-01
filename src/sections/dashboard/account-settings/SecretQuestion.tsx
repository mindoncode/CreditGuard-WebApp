import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, useTheme } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import {
  FormProvider,
  FormSelect,
  FormTextField,
} from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import { Any } from '../../../types';
import { ICONS } from '../../../utils';

function SecretQuestion() {
  const { login } = useAuth(); // incorrect action
  const theme: Any = useTheme();

  const [changeValues, setChangeValues] = useState({
    question: '',
    answer: '',
    confirmAnswer: '',
    currentPass: '',
  });
  const LoginSchema = Yup.object().shape({
    question: Yup.string().label('question').required(),
    answer: Yup.string().label('Answer').required(),
    confirmAnswer: Yup.string()
      .label('Confirm Answer')
      .oneOf([Yup.ref('answer'), null], 'Answer must match')
      .required(),
    currentPass: Yup.string()
      .label('currentPass')
      .required()
      .matches(/[A-Z]/, 'requires an uppercase')
      .matches(/[a-z]/, 'requires a lowercase')
      .matches(/[0-9]/, 'requires a number')
      .matches(/\W/, 'requires a symbol')
      .min(8),
  });
  const defaultValues = {
    question: '',
    answer: '',
    confirmAnswer: '',
    currentPass: '',
  };
  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
  });

  const {
    setError,
    setValue,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    try {
      await login(data.email, data.password);
    } catch (error: any) {
      let customErrorMessage: string;
      if (error.name === 'UserNotFoundException') {
        customErrorMessage = "You're not registered yet 👀";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'NotAuthorizedException') {
        customErrorMessage = 'Oops, incorrect password 👀';
        setError('password', { type: 'manual', message: customErrorMessage });
      } else if (error.name === 'UserNotConfirmedException') {
        customErrorMessage = "Oops, you're not verified yet 😬";
        setError('email', { type: 'manual', message: customErrorMessage });
      } else {
        customErrorMessage = error.message;
      }
      toast.error(customErrorMessage);
      setValue('password', '');
    }
  };
  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  const questions = [
    {
      value: 'select',
      label: 'Select Question',
    },
    {
      value: 'like',
      label: 'What do you like?',
    },
    {
      value: 'born',
      label: 'When was you born?',
    },
  ];

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box className='flex flex-col gap-6'>
        <Box className='flex flex-col'>
          <Text
            title='Secret Question'
            kind='caption'
            classes='!text-semibold !mb-2'
          />
          <Text
            title='Your security question will be used to validate your identity in the event of major changes to your account. Please choose a question with answers only you would know.'
            kind='content'
            classes='!text-gray-500'
          />
        </Box>
        <Box className='flex flex-col md:flex-row gap-4 justify-between'>
          <Box className='flex w-full relative'>
            <FormSelect
              name='question'
              label='question'
              color='secondary'
              placeholder='Choose Your Secret Question'
              data={questions}
            />
            {!errors.question && changeValues.question && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[18px] h-[18px] absolute right-12 top-4'
              />
            )}
          </Box>
          <Box className='flex w-full relative'>
            <FormTextField
              name='answer'
              label='Answer'
              placeholder='Secret Answer'
              color='secondary'
            />
            {!errors.answer && changeValues.answer && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-4 top-3.5'
              />
            )}
          </Box>
          <Box className='flex w-full relative'>
            <FormTextField
              name='confirmAnswer'
              label='Confirm Answer'
              placeholder='Confirm Secret Answer'
              color='secondary'
            />
            {!errors.confirmAnswer && changeValues.confirmAnswer && (
              <Image
                source={ICONS.radioButtonCheckIcon}
                classes='w-[20px] h-[20px] absolute right-4 top-3.5'
              />
            )}
          </Box>
        </Box>
        <Box className='flex w-full relative'>
          <FormTextField
            name='currentPass'
            label='Current Password'
            placeholder='Current Password'
            color='secondary'
          />
          {!errors.currentPass && changeValues.currentPass && (
            <Image
              source={ICONS.radioButtonCheckIcon}
              classes='w-[18px] h-[18px] absolute right-4 top-4'
            />
          )}
        </Box>
      </Box>
      <Box className='flex justify-center mt-[56px]'>
        <Box className='flex h-14 w-full md:w-[315px]'>
          <LoadingButton
            fullWidth
            size='large'
            type='submit'
            className='!h-[56px]'
            variant='contained'
            loading={isSubmitting}
            sx={{ background: theme.palette.main }}
          >
            Update Secret Question
          </LoadingButton>
        </Box>
      </Box>
    </FormProvider>
  );
}

export default SecretQuestion;
