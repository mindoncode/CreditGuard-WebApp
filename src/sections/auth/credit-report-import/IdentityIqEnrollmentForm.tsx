import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, IconButton, InputAdornment, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import * as Yup from 'yup';

import { Image, Text } from '../../../components';
import {
  FormProvider,
  FormSelect,
  FormTextField,
} from '../../../components/form';
import { toast } from '../../../components/NotiStackProvider';
import useAuth from '../../../hooks/useAuth';
import {
  cancelUserEnrollmentThunk,
  enrollUserThunk,
  verifySecurityQuestionsThunk,
} from '../../../redux/identity-iq/thunk';
import { createReportThunk } from '../../../redux/report/thunk';
import { getUserThunk, updateUserThunk } from '../../../redux/user/thunk';
import { AnyObject } from '../../../types';
import { ICONS } from '../../../utils';

function IdentityIqReportImportForm({
  getUser,
  enrollUser,
  cancelUserEnrollment,
  verifySecurityQuestions,
}: AnyObject) {
  const { userData } = useAuth();
  const [isUserCreated, setUSerCreated] = React.useState(false);
  const [questions, setQuestions] = React.useState<AnyObject[]>([]);
  const [isAccountVerified, setAccountVerified] = React.useState(false);
  const [isFailed, setFailed] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  useEffect(() => {
    getUser();
  }, []);

  const Schema = Yup.object().shape({
    username: Yup.string().label('Username').required(),
    ...(isAccountVerified
      ? { password: Yup.string().label('Password').required() }
      : {}),
    ...questions.reduce((newSchema: any, _question, index) => {
      return {
        ...newSchema,
        [`answer_${index}`]: Yup.string().label('Answer').required(),
      };
    }, {}),
  });

  const defaultValues = {
    username: userData?.email,
    ...(isAccountVerified ? { password: '' } : {}),
    ...questions.reduce((newSchema: any, _question, index) => {
      return { ...newSchema, [`answer_${index}`]: '' };
    }, {}),
  };

  const [changeValues, setChangeValues] = useState(defaultValues);

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues,
  });

  const {
    watch,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const onGoBack = () => {
    if (isUserCreated && !isAccountVerified) {
      cancelUserEnrollment();
    }
  };

  const onSubmit = async ({
    username: _username,
    password,
    ...answers
  }: any) => {
    try {
      if (isFailed) {
        onGoBack();
      } else if (isAccountVerified) {
        console.log({ password });
      } else if (!isUserCreated) {
        const userEnrolled = await enrollUser();
        if (userEnrolled.error) {
          const errorMessage =
            userEnrolled.payload?.message || 'IdentityIQ enrollment failed';
          toast.error(errorMessage);
          setError('afterSubmit', { message: errorMessage });
          setFailed(true);
          return;
        }
        setUSerCreated(true);
        setQuestions(userEnrolled.payload?.questions);
      } else {
        const securityQuestionsResult = await verifySecurityQuestions({
          answers: Object.values(answers),
        });
        if (securityQuestionsResult.error) {
          const errorMessage =
            securityQuestionsResult.payload?.message ||
            'IdentityIQ enrollment failed';
          toast.error(errorMessage);
          setError('afterSubmit', { message: errorMessage });
          setFailed(true);
          return;
        }
        console.log(securityQuestionsResult.payload);

        if (securityQuestionsResult.payload?.questions) {
          setQuestions(securityQuestionsResult.payload?.questions);
        } else if (securityQuestionsResult.payload?.isSuccess) {
          setAccountVerified(true);
        }
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };
  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v: any) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  return (
    <Box className='mt-[56px]'>
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <Box className='flex flex-col gap-2'>
            <Text title='username' kind='content' classes='!font-semibold' />
            <Box className='flex w-full relative'>
              <FormTextField
                name='username'
                label='username'
                placeholder='Please enter username'
                disabled
              />
              {!errors.username && changeValues.username && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                />
              )}
            </Box>
          </Box>
          {isAccountVerified && (
            <Box className='flex w-full relative'>
              <FormTextField
                name='password'
                label='Password'
                type={showPassword ? 'text' : 'password'}
                placeholder='Please enter password'
                autoComplete='on'
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end' className='!mr-[10px]'>
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge='end'
                      >
                        <Image
                          source={
                            showPassword
                              ? ICONS.inputEyeShowIcon
                              : ICONS.inputEyeHideIcon
                          }
                          classes='w-6 h-6'
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              {!errors.password && changeValues.password && (
                <Image
                  source={ICONS.radioButtonCheckIcon}
                  classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                />
              )}
            </Box>
          )}
          {isUserCreated &&
            !isAccountVerified &&
            !isFailed &&
            questions.map((question, index) => (
              <Box className='flex flex-col gap-2'>
                <Text
                  title={question.text.substring(3)}
                  kind='content'
                  classes='!font-semibold'
                />
                <Box className='flex w-full relative'>
                  <FormSelect
                    name={`answer_${index}`}
                    label={`answer_${index}`}
                    color='secondary'
                    data={[
                      {
                        value: '',
                        label: 'Select answer',
                      },
                      ...question.answers.map((answer: any) => ({
                        label: answer.text,
                        value: answer.id,
                      })),
                    ]}
                  />
                  {!errors[`answer_${index}`] &&
                    changeValues[`answer_${index}`] && (
                      <Image
                        source={ICONS.radioButtonCheckIcon}
                        classes='w-[20px] h-[20px] absolute right-12 top-3.5'
                      />
                    )}
                </Box>
              </Box>
            ))}
        </Stack>
        {errors.afterSubmit && (
          <Box className='flex flex-row !bg-white rounded-2xl gap-[10px] p-4 mt-4'>
            <Image source={ICONS.triangleExcalmationRed} classes='w-6 h-6' />
            <Text
              title={errors.afterSubmit.message}
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
        )}
        <Box className='flex items-center flex-col-reverse md:flex-row md:justify-between mt-[38px] gap-8 lg:gap-0'>
          <Box className='flex justify-center'>
            <LoadingButton
              size='large'
              className='!w-fit hover:!bg-transparent !p-0 !h-fit'
              onClick={onGoBack}
            >
              <Text
                title='Back'
                kind='comment'
                classes='underline  !text-black !normal-case'
              />
            </LoadingButton>
          </Box>
          <Box className='w-full md:w-fit'>
            <LoadingButton
              size='large'
              type='submit'
              variant='contained'
              loading={isSubmitting}
              className='w-full lg:!min-w-[207px] !px-0 lg:w-[207px] min-h-[56px]'
            >
              <Text
                title={(() => {
                  let buttonText;
                  if (isAccountVerified) {
                    buttonText = 'Import Credit Reports';
                  } else if (isFailed) {
                    buttonText = 'Cancel';
                  } else {
                    buttonText = 'Next';
                  }
                  return buttonText;
                })()}
                kind='comment'
                classes='!-tracking-[0.01em]'
              />
            </LoadingButton>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}

export default connect(
  ({ user }) => ({
    user,
  }),
  {
    updateUser: updateUserThunk,
    getUser: getUserThunk,
    createReport: createReportThunk,
    enrollUser: enrollUserThunk,
    cancelUserEnrollment: cancelUserEnrollmentThunk,
    verifySecurityQuestions: verifySecurityQuestionsThunk,
  },
)(IdentityIqReportImportForm);
