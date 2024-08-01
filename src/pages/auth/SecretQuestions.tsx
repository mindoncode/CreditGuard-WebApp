import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Container,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';

import { Image, Text } from '../../components';
import { FormProvider } from '../../components/form';
import LoadingScreen from '../../components/LoadingScreen';
import { toast } from '../../components/NotiStackProvider';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import {
  cancelUserEnrollmentThunk,
  enrollUserThunk,
  verifySecurityQuestionsThunk,
} from '../../redux/identity-iq/thunk';
import { getUserThunk, updateUserThunk } from '../../redux/user/thunk';
import { PATH_DASHBOARD } from '../../routes/paths';
import { AnyObject } from '../../types';
import { ICONS, IMAGES } from '../../utils';

function SecretQuestions({
  user,
  getUser,
  updateUser,
  enrollUser,
  verifySecurityQuestions,
}: AnyObject) {
  const isMobile = useResponsive('down', 'sm');

  const [isLoading, setLoading] = React.useState(true);
  const [isUserCreated, setUserCreated] = React.useState(false);
  const [questions, setQuestions] = React.useState<AnyObject[]>([]);
  const navigate = useNavigate();

  const Schema = Yup.object().shape({
    ...questions.reduce((newSchema: any, _question, index) => {
      return {
        ...newSchema,
        [`answer_${index}`]: Yup.string().label('Answer').required(),
      };
    }, {}),
  });

  const defaultValues = {
    ...questions.reduce((newSchema: any, _question, index) => {
      return { ...newSchema, [`answer_${index}`]: '' };
    }, {}),
  };

  const methods = useForm({
    resolver: yupResolver(Schema),
    defaultValues,
  });

  const {
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const enrollNewUser = async () => {
    try {
      setUserCreated(true);
      const userEnrolled = await enrollUser();
      if (userEnrolled.error) {
        const errorMessage =
          userEnrolled.payload?.message || 'IdentityIQ enrollment failed';
        toast.error(errorMessage);
        setError('afterSubmit', { message: errorMessage });
        return;
      }
      setQuestions(userEnrolled.payload?.questions);

      setLoading(false);
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  useEffect(() => {
    if (user.data && !isUserCreated) {
      enrollNewUser();
    }
  }, [user.data]);

  const onSubmit = async (data: any) => {
    try {
      const securityQuestionsResult = await verifySecurityQuestions({
        answers: Object.values(data),
      });
      if (securityQuestionsResult.error) {
        const errorMessage =
          securityQuestionsResult.payload?.message ||
          'IdentityIQ enrollment failed';
        toast.error(errorMessage);
        setError('afterSubmit', { message: errorMessage });
        return;
      }
      if (securityQuestionsResult.payload?.questions) {
        setQuestions(securityQuestionsResult.payload?.questions);
      } else if (securityQuestionsResult.payload?.isSuccess) {
        const updatedUser = await updateUser({
          ...user.data,
          bureauCredentials: [
            {
              username: user.data?.email,
              password: 'AIIDPRO',
              bureau: 'AIIDPRO',
            },
          ],
        });
        if (updatedUser.error) {
          toast.error('Failed to updated Credentials');
        }
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  return (
    <Page title='Credit Report Import'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='md:!max-w-[1440px] min-h-screen md:!px-10 !flex !items-center !justify-center'
      >
        <Box className='w-full  flex flex-col xl:flex-row !gap-[56px] xl:!gap-[139px] !py-10 md:!py-[22px] xl:!h-[860px]'>
          <Box className='flex flex-col xl:py-[18px] xl:w-[553px]'>
            <Image source={IMAGES.authLogo} classes='w-[200px] h-[21px]' />
            <Box className='flex flex-col mb-[56px] mt-[56px] md:mt-[72px]'>
              <Text title='Secret questions' kind='lgTitle' />
              <Text
                title='To complete your registration, answer 3 secret questions'
                kind='comment'
                classes='!text-gray-500'
              />
            </Box>
            {!errors.afterSubmit && isLoading && (
              <LoadingScreen isFullScreen={false} />
            )}
            {errors.afterSubmit && (
              <Box className='flex flex-row !bg-white rounded-2xl gap-[10px] p-4 mt-2'>
                <Image
                  source={ICONS.triangleExcalmationRed}
                  classes='w-6 h-6'
                />
                <Text
                  title={errors.afterSubmit.message}
                  kind='comment'
                  classes='!text-gray-500'
                />
              </Box>
            )}
            {!errors.afterSubmit && !isLoading && (
              <FormProvider onSubmit={handleSubmit(onSubmit)}>
                {questions.map((question, index) => (
                  <Box
                    className='flex flex-col gap-4 !mt-84 !mb-[38px]'
                    key={`${`answer_${index}`}`}
                  >
                    <Box className='flex flex-col gap-4'>
                      <Text title={question.text} kind='caption' classes='' />
                      <Controller
                        name={`answer_${index}`}
                        control={control}
                        render={({ field }: any) => (
                          <RadioGroup
                            aria-labelledby='demo-radio-buttons-group-label'
                            {...field}
                            className='flex gap-4'
                            onChange={(event) => {
                              field.onChange(event.target.value);
                            }}
                          >
                            {question.answers.map((answer: any) => {
                              console.log(answer);

                              return (
                                <FormControlLabel
                                  key={`key-${answer.id}`}
                                  className={`!m-0 w-full border cursor-pointer ${
                                    field.value === answer.id
                                      ? 'border-green-500'
                                      : 'border-gray-100'
                                  } h-[56px] !p-4 rounded-lg`}
                                  value={answer.id}
                                  control={
                                    <Radio
                                      icon={
                                        <Image
                                          source={ICONS.unchecked}
                                          classes='w-6 h-6'
                                        />
                                      }
                                      checkedIcon={
                                        <Image
                                          source={ICONS.check}
                                          classes='w-6 h-6'
                                        />
                                      }
                                      className='!-mt-[1px] !p-0'
                                    />
                                  }
                                  label={
                                    <Text
                                      classes='!ml-3 text-gray-500'
                                      title={answer.text}
                                    />
                                  }
                                />
                              );
                            })}
                          </RadioGroup>
                        )}
                      />
                    </Box>
                  </Box>
                ))}
                <LoadingButton
                  size='large'
                  variant='contained'
                  type='submit'
                  sx={{
                    minWidth: '207px',
                    minHeight: '56px',
                    marginBottom: '30px',
                  }}
                  loading={isSubmitting}
                  onClick={() => {
                    navigate(PATH_DASHBOARD.general.home);
                  }}
                >
                  Next
                </LoadingButton>
              </FormProvider>
            )}
          </Box>
          <Box className='flex flex-col relative !rounded-[35px] bg-gray-900 xl:min-w-[668px] h-[400px] md:h-[700px] xl:h-[780px] items-center mt-4'>
            <Image
              source={IMAGES.secretQuestionAdv}
              classes=' absolute h-full fit-content !rounded-[35px] '
            />
          </Box>
        </Box>
      </Container>
    </Page>
  );
}

export default connect(
  ({ user }) => ({
    user,
  }),
  {
    getUser: getUserThunk,
    updateUser: updateUserThunk,
    enrollUser: enrollUserThunk,
    cancelUserEnrollment: cancelUserEnrollmentThunk,
    verifySecurityQuestions: verifySecurityQuestionsThunk,
  },
)(SecretQuestions);
