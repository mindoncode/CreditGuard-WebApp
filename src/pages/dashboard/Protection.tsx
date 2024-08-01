import { Box, Button, Container, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { CardWithContainer, CommonButton, Text } from '../../components';
import Page from '../../components/Page';
import useResponsive from '../../hooks/useResponsive';
import {
  createProtectionThunk,
  getProtectionThunk,
} from '../../redux/protection/thunk';
import { PATH_DASHBOARD } from '../../routes/paths';
import CustomTabs from '../../sections/dashboard/protection/custom-tabs';
import { TCardListItem } from '../../sections/dashboard/protection/custom-tabs/types';
import {
  ActionCardItem,
  FirstCardItem,
  SecondCardItem,
} from '../../sections/dashboard/protection/step-cards';
import StepStatusMarker from '../../sections/dashboard/protection/step-status';
import {
  protectionTitles,
  stepFirst1,
  stepFirst2,
  stepSecond1,
  stepSecond2,
  stepSecond3,
  stepThird,
} from '../../utils/data';

function Protection({ protection, getProtection, createProtection }: any) {
  const navigate = useNavigate();
  const isMobile = useResponsive('down', 'sm');

  const [curStep, setCurStep] = useState(0); // 0 - 3
  const [loading, setLoading] = useState(false); // 0 - 3

  useEffect(() => {
    getProtection();
  }, []);

  const firstStep1: TCardListItem[] = stepFirst1;
  const firstStep2: TCardListItem[] = stepFirst2;

  const tabListItems1: TCardListItem[] = stepSecond1;
  const tabListItems2: TCardListItem[] = stepSecond2;
  const tabListItems3: TCardListItem[] = stepSecond3;

  const thirdStep: TCardListItem[] = stepThird;

  const [selectedGoals, setGoals] = useState(
    Array.from(Array(firstStep1.length).fill(false)),
  );
  const [selectedFamilyMembers, setFamilyMembers] = useState(
    Array.from(Array(firstStep2.length).fill(false)),
  );

  const [selectedIdentityMonitoring, setIdentityMonitoring] = useState(
    Array.from(Array(tabListItems1.length).fill(false)),
  );
  const [selectedFraudProtection, setFraudProtection] = useState(
    Array.from(Array(tabListItems2.length).fill(false)),
  );
  const [selectedMalwareAndVpn, setMalwareAndVpn] = useState(
    Array.from(Array(tabListItems3.length).fill(false)),
  );

  const [selectedActionPlan, setActionPlan] = useState(
    Array.from(Array(thirdStep.length).fill(false)),
  );

  const onToggleCheckboxCardItem = (
    index: number,
    selectedItems: any,
    setSelectItems: any,
  ) => {
    const update = [...selectedItems];
    update[index] = !update[index];
    setSelectItems(update);
  };
  const onToggleRadioCardItem = (
    index: number,
    selectedItems: any,
    setSelectItems: any,
  ) => {
    const update = [...selectedItems].map(() => false);
    update[index] = true;
    setSelectItems(update);
  };

  useEffect(() => {
    if (protection.data) {
      setGoals(
        firstStep1.map((item) => protection.data.goals.includes(item.value)),
      );

      setIdentityMonitoring(
        tabListItems1.map((item) =>
          protection.data.identityMonitoring.includes(item.value),
        ),
      );
      setFraudProtection(
        tabListItems2.map((item) =>
          protection.data.fraudProtection.includes(item.value),
        ),
      );
      setMalwareAndVpn(
        tabListItems3.map((item) =>
          protection.data.malwareAndVpn.includes(item.value),
        ),
      );

      setFamilyMembers(
        firstStep2.map((item) => protection.data.familyMembers === item.value),
      );
      setActionPlan(
        thirdStep.map((item) =>
          protection.data.actionPlan.includes(item.value),
        ),
      );
    }
  }, [protection.data]);

  const submitProtection = async () => {
    setLoading(true);
    const protectionData = {
      goals: selectedGoals
        .map((item, index) => ({
          selected: item,
          value: firstStep1[index].value,
        }))
        .filter((item) => item.selected)
        .map((item) => item.value),
      familyMembers:
        selectedFamilyMembers
          .map((item, index) => ({
            selected: item,
            value: firstStep2[index].value,
          }))
          .filter((item) => item.selected)
          .map((item) => item.value)[0] || firstStep2[3].value,
      identityMonitoring: selectedIdentityMonitoring
        .map((item, index) => ({
          selected: item,
          value: tabListItems1[index].value,
        }))
        .filter((item) => item.selected)
        .map((item) => item.value),
      fraudProtection: selectedFraudProtection
        .map((item, index) => ({
          selected: item,
          value: tabListItems2[index].value,
        }))
        .filter((item) => item.selected)
        .map((item) => item.value),
      malwareAndVpn: selectedMalwareAndVpn
        .map((item, index) => ({
          selected: item,
          value: tabListItems3[index].value,
        }))
        .filter((item) => item.selected)
        .map((item) => item.value),
      actionPlan: selectedActionPlan
        .map((item, index) => ({
          selected: item,
          value: thirdStep[index].value,
        }))
        .filter((item) => item.selected)
        .map((item) => item.value),
    };
    await createProtection(protectionData);
    setLoading(false);
  };

  const onStepStatusChange = async (step: number) => {
    if (step === 1) {
      await submitProtection();
    }
    let update = curStep + step;
    if (update < 0) {
      update = 0;
      // goto prev page
      navigate(PATH_DASHBOARD.root);
    } else if (update > protectionTitles.length - 1) {
      update = protectionTitles.length - 1;
      // goto next page
      navigate(PATH_DASHBOARD.root);
    } else {
      setCurStep(update);
    }
  };

  return (
    <Page title='Protection'>
      <Container
        data-aos={!isMobile ? 'fade-left' : 'fade-up'}
        className='!max-w-[1360px] !px-0 pb-[105px]'
      >
        <Box className='flex w-full !px-4 md:!pl-[201px] md:!pr-[193.5px]'>
          <Box className='flex flex-row w-full  justify-between relative'>
            <Box>
              <StepStatusMarker
                step={1}
                stepStatus={protectionTitles[curStep].status}
              />
              <Box className='hidden md:flex justify-center items-center absolute w-[98px] top-[56px] -left-[28px]'>
                <Text
                  title='Identify Your Goals'
                  kind='content'
                  classes={`${protectionTitles[curStep].status >= 1 ? '!text-white' : '!text-[#A1A1A1]'} !text-center`}
                />
              </Box>
              <Box className='flex md:hidden justify-center items-center absolute  top-[56px]'>
                <Text
                  title='Identify Your Goals'
                  kind='content'
                  classes={`${protectionTitles[curStep].status === 1 ? '!text-white' : '!text-[#A1A1A1] hidden'} !text-center`}
                />
              </Box>
            </Box>
            <Box
              className={`flex w-[258px] h-[0px]  border-b  mt-[19.6px] mx-4 ${curStep === 0 || curStep === 1 ? 'border-dashed border-white-10' : 'border-green-500'}`}
            />
            <Box>
              <StepStatusMarker
                step={2}
                stepStatus={protectionTitles[curStep].status}
              />
              <Box className='hidden md:flex justify-center items-center absolute w-[165px] top-[56px] -ml-[62px]'>
                <Text
                  title='Protect and Monitor Your Identity'
                  kind='comment'
                  classes={`${protectionTitles[curStep].status >= 2 ? '!text-white' : '!text-[#A1A1A1]'} !text-center`}
                />
              </Box>
              <Box className='flex md:hidden justify-center items-center absolute  top-[56px]  -ml-[105px] '>
                <Text
                  title='Protect and Monitor Your Identity'
                  kind='comment'
                  classes={`${protectionTitles[curStep].status === 2 ? '!text-white' : '!text-[#A1A1A1] !hidden'} !text-center`}
                />
              </Box>
            </Box>
            <Box
              className={`flex w-[258px] h-[0px]  border-b   mt-[19.6px] mx-4 ${curStep === 3 ? 'border-green-500' : 'border-dashed border-white-10'}`}
            />
            <Box>
              <StepStatusMarker
                step={3}
                stepStatus={protectionTitles[curStep].status}
              />
              <Box className='hidden md:flex justify-center items-center absolute w-[103px] top-[56px] -ml-[32px]'>
                <Text
                  title='Your Action Plan'
                  kind='comment'
                  classes={`${protectionTitles[curStep].status >= 3 ? '!text-white' : '!text-[#A1A1A1]'} !text-center`}
                />
              </Box>
              <Box className='flex md:hidden justify-center items-center absolute  top-[56px] -ml-[87px]'>
                <Text
                  title='Your Action Plan'
                  kind='comment'
                  classes={`${protectionTitles[curStep].status === 3 ? '!text-white' : '!text-[#A1A1A1] !hidden'} !text-center`}
                />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className='flex mt-[82px] md:mt-[132px]'>
          <Grid container spacing={6}>
            <Grid item sm={12} md={12} className='flex !flex-col'>
              <CardWithContainer classes='!gap-10 !py-14 !px-4 md:!px-[116px]'>
                <Box className=''>
                  <Text
                    classes='!text-[24px] md:!text-[32px] !font-semibold md:!leading-[44.8px] text-center'
                    title={protectionTitles[curStep].title}
                  />
                  <Text
                    classes='!mt-2 text-center text-gray-500'
                    title={protectionTitles[curStep].description}
                  />
                </Box>
                {curStep === 0 && (
                  <Box>
                    <Grid className='' container spacing={2}>
                      {firstStep1.map((item, index) => (
                        <Grid
                          key={`${`key${index}`}`}
                          item
                          xs={6}
                          lg={4}
                          className='!w-full !pl-4 !pt-4'
                        >
                          <FirstCardItem
                            {...item}
                            checked={selectedGoals[index]}
                            onClick={() =>
                              onToggleCheckboxCardItem(
                                index,
                                selectedGoals,
                                setGoals,
                              )
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {curStep === 1 && (
                  <Box>
                    <Grid className='' container spacing={2}>
                      {firstStep2.map((item, index) => (
                        <Grid key={`${`key${index}`}`} item xs={12} lg={6}>
                          <SecondCardItem
                            {...item}
                            checked={selectedFamilyMembers[index]}
                            onClick={() =>
                              onToggleRadioCardItem(
                                index,
                                selectedFamilyMembers,
                                setFamilyMembers,
                              )
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {curStep === 2 && (
                  <CustomTabs
                    selectedIdentityMonitoring={selectedIdentityMonitoring}
                    setIdentityMonitoring={setIdentityMonitoring}
                    selectedFraudProtection={selectedFraudProtection}
                    setFraudProtection={setFraudProtection}
                    selectedMalwareAndVpn={selectedMalwareAndVpn}
                    setMalwareAndVpn={setMalwareAndVpn}
                    onToggleCheckboxCardItem={onToggleCheckboxCardItem}
                    protection={protection?.data}
                    createProtection={createProtection}
                    submitProtection={submitProtection}
                  />
                )}

                {curStep === 3 && (
                  <Box>
                    <Grid className='' container spacing={2}>
                      {thirdStep.map((item, index) => (
                        <Grid key={`${`key${index}`}`} item lg={4} md={6}>
                          <ActionCardItem
                            {...item}
                            checked={selectedActionPlan[index]}
                            onClick={() =>
                              onToggleCheckboxCardItem(
                                index,
                                selectedActionPlan,
                                setActionPlan,
                              )
                            }
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                <Box className=' flex flex-col-reverse md:flex-row justify-between items-center gap-4 md:gap-0'>
                  <Button
                    className='!text-black !underline underline-offset-2 hover:!bg-transparent !p-0 !mx-0 md:!min-w-fit'
                    onClick={() => onStepStatusChange(-1)}
                  >
                    Back
                  </Button>
                  <CommonButton
                    classes='!w-full md:!w-[207px] !min-h-[56px] !text-base font-normal'
                    title={
                      curStep === protectionTitles.length - 1
                        ? 'Finish'
                        : 'Next'
                    }
                    kind='red'
                    onAction={() => onStepStatusChange(1)}
                    loading={loading}
                  />
                </Box>
              </CardWithContainer>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Page>
  );
}

export default connect(({ protection }) => ({ protection }), {
  createProtection: createProtectionThunk,
  getProtection: getProtectionThunk,
})(Protection);
