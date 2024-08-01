/* eslint-disable jsx-a11y/alt-text */
import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import { Box, Grid } from '@mui/material';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { Image, Text } from '../../../../components';
import { FormProvider, FormTextField } from '../../../../components/form';
import { AnyObject } from '../../../../types';
import { COLORS, ICONS } from '../../../../utils';
import {
  stepSecond1,
  stepSecond1Dark,
  stepSecond2,
  stepSecond3,
} from '../../../../utils/data';
import { DetailTabContainer } from '../item-card-container';
import { DarkCardItem, ThirdCardItem } from '../step-cards';
import FamilyProtectionForm from './FamilyProtectionForm';
import { DetailTabList, TCardListItem } from './types';

const CustomTabPanelPropTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

type TTabPanelProps = InferProps<typeof CustomTabPanelPropTypes> | AnyObject;

export function CustomTabPanel(props: TTabPanelProps) {
  const { children, value, index } = props;
  return <Box>{value === index && <Box>{children}</Box>}</Box>;
}

function CustomTabs({
  selectedIdentityMonitoring,
  setIdentityMonitoring,
  selectedFraudProtection,
  setFraudProtection,
  selectedMalwareAndVpn,
  setMalwareAndVpn,
  onToggleCheckboxCardItem,
  protection,
  createProtection,
  submitProtection,
}: any) {
  const tabListItems1: TCardListItem[] = stepSecond1; // tab-0; Identify Monitoring
  const tabListItems1Dark: TCardListItem[] = stepSecond1Dark; // tab-0; Identify Monitoring / Dark
  const tabListItems2: TCardListItem[] = stepSecond2; // tab-1; Fraud Protection
  const tabListItems3: TCardListItem[] = stepSecond3; // tab-2; Malware & VPN

  const [tabIndex, setTabIndex] = useState(0); // 0 - 2

  const [detailTab, setDetailTab] = useState<DetailTabList | undefined | ''>();
  const [detailSubMonitoringTab, setDetailSubMonitoringTab] = useState<
    TCardListItem | undefined
  >();

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setDetailTab('');
    setDetailSubMonitoringTab(undefined);
    setTabIndex(newValue);
  };

  const onDetailTabChange = async (val: DetailTabList | undefined | '') => {
    if (['dark', 'familyProtection'].includes(val || '')) submitProtection();
    setDetailTab(val);
  };

  const schema = Yup.object().shape({
    monitoringData: Yup.string()
      .label(detailSubMonitoringTab?.title || 'Data')
      .matches(
        detailSubMonitoringTab?.formData?.validation?.regex,
        detailSubMonitoringTab?.formData?.validation?.error,
      )
      .required(),
  });

  const [changeValues, setChangeValues] = useState({
    monitoringData: '',
  });

  const defaultValues = {
    monitoringData: '',
  };

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = async (data: any) => {
    if (detailSubMonitoringTab?.dataField) {
      const protectionData = {
        [detailSubMonitoringTab?.dataField]: [
          ...new Set([
            ...protection[detailSubMonitoringTab?.dataField],
            data.monitoringData,
          ]),
        ],
      };
      await createProtection(protectionData);
      reset();
    }
  };

  useEffect(() => {
    reset();
  }, [detailSubMonitoringTab]);

  useEffect(() => {
    const subscription = watch((value: any) =>
      setChangeValues((v) => ({ ...v, ...value })),
    );
    return () => subscription.unsubscribe();
  }, [watch]);

  const handleAddDependent = () => {
    onDetailTabChange(DetailTabList.familyProtection);
  };

  const handleOpenDependentForm = () => {
    onDetailTabChange(DetailTabList.family);
  };

  return (
    <Box>
      <Box className='flex justify-center pb-10'>
        <Tabs
          TabIndicatorProps={{
            className: '!bg-red-500',
          }}
          className='!shadow-[inset_0_-2px_0_#E5E5E5] md:w-fit'
          value={tabIndex}
          onChange={handleTabChange}
          sx={{
            '.Mui-selected': {
              color: `${COLORS.gray800} !important`,
            },
          }}
        >
          <Tab
            className='!px-0 !py-6 text-gray-800 !w-[93px] md:!w-fit !mr-8'
            label={
              <Text
                kind='content'
                classes='normal-case font-medium !text-start md:!text-center'
                title='Identity Monitoring'
              />
            }
          />
          <Tab
            className='!px-0 !py-6 !mr-0 !w-[93px] md:!w-fit'
            label={
              <Text
                kind='content'
                classes='normal-case font-medium !text-start md:!text-center'
                title='Fraud Protection'
              />
            }
          />
          <Tab
            className='!px-0 !py-6 !ml-8 !w-[93px] md:!w-fit'
            label={
              <Text
                kind='content'
                classes='normal-case font-medium !text-start md:!text-center'
                title='Malware & VPN'
              />
            }
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={tabIndex} index={0}>
        {detailTab === DetailTabList.dark && (
          <DetailTabContainer
            title='Dark Web & Internet Monitoring'
            onClose={() => {
              setDetailTab('');
              setDetailSubMonitoringTab(undefined);
            }}
          >
            <Grid className='' container spacing={2}>
              {tabListItems1Dark.map((item, index) => (
                <Grid key={`${`key${index}`}`} item lg={4}>
                  <DarkCardItem
                    {...item}
                    detail={`${protection[item.dataField || 'undefined']?.length} items monitored`}
                    checked={
                      protection[item.dataField || 'undefined']?.length > 0
                    }
                    onClick={() => {
                      onDetailTabChange(DetailTabList.darkProtection);
                      setDetailSubMonitoringTab(item);
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </DetailTabContainer>
        )}
        {detailTab === DetailTabList.darkProtection ? (
          <DetailTabContainer
            title='Dark Web & Internet Monitoring'
            onClose={() => setDetailTab(DetailTabList.dark)}
          >
            <Grid className='' container spacing={3}>
              <Grid item lg={6}>
                {protection[detailSubMonitoringTab?.dataField || '']?.map(
                  (item: string, index: number) => (
                    <DarkCardItem
                      key={`${`key${index}`}`}
                      title={item}
                      detail='Currently Monitoring'
                      hideCheckIcon
                      containerClassName='!h-fit mb-2'
                      checked
                    />
                  ),
                )}
                <FormProvider
                  methods={methods}
                  onSubmit={handleSubmit(onSubmit)}
                >
                  <Box className='flex flex-col gap-2 w-full mt-4'>
                    <Text
                      title={`New ${detailSubMonitoringTab?.title}`}
                      kind='content'
                      classes='!font-semibold !text-gray-800'
                    />
                    <Box className='flex w-full relative'>
                      <FormTextField
                        name='monitoringData'
                        label={detailSubMonitoringTab?.title}
                        placeholder={
                          detailSubMonitoringTab?.formData?.placeholder ||
                          detailSubMonitoringTab?.title
                        }
                        color='secondary'
                      />
                      {!errors.monitoringData &&
                        changeValues.monitoringData && (
                          <Image
                            source={ICONS.radioButtonCheckIcon}
                            classes='w-[20px] h-[20px] absolute right-4 top-3.5'
                          />
                        )}
                    </Box>
                  </Box>
                  <LoadingButton
                    fullWidth
                    size='large'
                    type='submit'
                    variant='contained'
                    className='!h-[56px] !text-white !bg-black hover:!bg-red-500 !mt-4'
                    loading={isSubmitting}
                  >
                    + Add Another {detailSubMonitoringTab?.title}
                  </LoadingButton>
                </FormProvider>
              </Grid>
              <Grid item lg={6}>
                <Box className='flex p-8 bg-gray-900 rounded-2xl'>
                  <img className='w-6 h-6' src={ICONS.inforCircleDisabled} />
                  <Box className='!ml-2.5 flex flex-col'>
                    <Text
                      classes='!text-normal !font-semibold text-white'
                      title={detailSubMonitoringTab?.title}
                    />
                    <Text
                      classes='!mt-2.5 !text-sm text-white-70 tracking-[-0.1px]'
                      title={`Identity thieves might use your ${detailSubMonitoringTab?.title} to steal sensitive information or create a fake identity using your information.`}
                    />
                    <br />
                    <Text
                      classes='!text-sm text-white-70 tracking-[-0.1px]'
                      title={`We can monitor ${detailSubMonitoringTab?.formData?.maxRecords > 0 ? `up to ${detailSubMonitoringTab?.formData.maxRecords}` : ''} ${detailSubMonitoringTab?.title.toLocaleLowerCase()}s for you.`}
                    />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </DetailTabContainer>
        ) : (
          <Box>
            {detailTab !== DetailTabList.dark && (
              <Grid className='' container spacing={2}>
                {tabListItems1.map((item, index) => (
                  <Grid key={`${`key${index}`}`} item lg={4}>
                    <ThirdCardItem
                      {...item}
                      {...(item.value === 'dark-web-and-internet-monitoring'
                        ? {
                            detail: `Monitoring ${tabListItems1Dark
                              .map((data) => data.dataField)
                              .reduce(
                                (count: number, dataField: any) =>
                                  count +
                                  (protection?.[dataField]?.length > 0 ? 1 : 0),
                                0,
                              )} items`,
                          }
                        : {})}
                      checked={selectedIdentityMonitoring[index]}
                      onClick={() =>
                        onToggleCheckboxCardItem(
                          index,
                          selectedIdentityMonitoring,
                          setIdentityMonitoring,
                        )
                      }
                      onAdd={() => onDetailTabChange(item.onAddBtn)}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={tabIndex} index={1}>
        {detailTab === DetailTabList.family && (
          <DetailTabContainer
            title='Family Protection'
            onClose={handleAddDependent}
          >
            <FamilyProtectionForm onAddDependent={handleAddDependent} />
          </DetailTabContainer>
        )}
        {detailTab !== DetailTabList.familyProtection &&
          detailTab !== DetailTabList.family && (
            <Box>
              <Grid className='' container spacing={4}>
                {tabListItems2.map((item, index) => (
                  <Grid key={`${`key${index}`}`} item lg={4}>
                    <ThirdCardItem
                      {...item}
                      {...(item.dataField
                        ? {
                            detail: `Monitoring ${protection[item.dataField || 'undefined']?.length} items`,
                          }
                        : {})}
                      checked={selectedFraudProtection[index]}
                      onClick={() =>
                        onToggleCheckboxCardItem(
                          index,
                          selectedFraudProtection,
                          setFraudProtection,
                        )
                      }
                      onAdd={() => onDetailTabChange(item.onAddBtn)}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        {detailTab === DetailTabList.familyProtection && (
          <DetailTabContainer
            title='Family Protection'
            onClose={() => {
              setDetailTab('');
              setDetailSubMonitoringTab(undefined);
            }}
          >
            <Grid className='' container spacing={3}>
              <Grid item lg={6}>
                {protection?.family.map((data: any, index: number) => (
                  <DarkCardItem
                    key={`${`key${index}`}`}
                    title={`${data.firstName} ${data.lastName}`}
                    detail='Protected'
                    hideCheckIcon
                    containerClassName='!h-fit mb-2'
                    checked
                    onClick={() => {}}
                    onAdd={() => {}}
                  />
                ))}
                <LoadingButton
                  fullWidth
                  size='large'
                  type='submit'
                  variant='contained'
                  className='!h-[56px] !text-white !bg-black hover:!bg-red-500 !mt-4'
                  onClick={() => {
                    handleOpenDependentForm();
                  }}
                >
                  + Add Another Dependent
                </LoadingButton>
              </Grid>
              <Grid item lg={6}>
                <Box className='flex p-8 bg-gray-900 rounded-2xl'>
                  <img className='w-6 h-6' src={ICONS.inforCircleDisabled} />
                  <Box className='!ml-2.5 flex flex-col'>
                    <Text
                      classes='!text-normal !font-semibold text-white'
                      title='Adding Family Members'
                    />
                    <Text
                      classes='!mt-2.5 !text-sm text-white-70 tracking-[-0.1px]'
                      title='By adding family members here, you are enrolling them in Family Protection from AIIDPRO. This protection includes $25,000 of insurance per family member and fraud restoration assistance.'
                    />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </DetailTabContainer>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={tabIndex} index={2}>
        <Box>
          <Grid className='' container spacing={4}>
            {tabListItems3.map((item, index) => (
              <Grid key={`${`key${index}`}`} item lg={6}>
                <ThirdCardItem
                  {...item}
                  checked={selectedMalwareAndVpn[index]}
                  onClick={() =>
                    onToggleCheckboxCardItem(
                      index,
                      selectedMalwareAndVpn,
                      setMalwareAndVpn,
                    )
                  }
                >
                  {index === 0 && (
                    <Box className='mt-6'>
                      <Box className='flex'>
                        <img className='w-6 h-6' src={ICONS.protection} />
                        <Box className='!ml-2 flex flex-col '>
                          <Text
                            classes='!text-sm !font-semibold'
                            title='Protection'
                          />
                          <Text
                            classes='!mt-1 !text-xs text-gray-500'
                            title={`Bitdefender's unbeatable multi-layered protection keeps your devices safe from all new and existing e-threats.`}
                          />
                        </Box>
                      </Box>
                      <Box className='flex mt-3'>
                        <img className='w-6 h-6' src={ICONS.performance} />
                        <Box className='!ml-2 flex flex-col '>
                          <Text
                            classes='!text-sm !font-semibold'
                            title='Performance'
                          />
                          <Text
                            classes='!mt-1 !text-xs text-gray-500'
                            title='Bitdefender security software reacts instantly to malware without compromising your systems performance.'
                          />
                        </Box>
                      </Box>
                      <Box className='flex mt-3'>
                        <img className='w-6 h-6' src={ICONS.privacy} />
                        <Box className='!ml-2 flex flex-col '>
                          <Text
                            classes='!text-sm !font-semibold'
                            title='Privacy'
                          />
                          <Text
                            classes='!mt-1 !text-xs text-gray-500'
                            title='Bitdefender complete protection takes care of your online privacy and personal information.'
                          />
                        </Box>
                      </Box>
                    </Box>
                  )}
                  {index === 1 && (
                    <Box className='flex mt-6 p-6 bg-gray-50 rounded-2xl'>
                      <img className='w-6 h-6' src={ICONS.inforCircle} />
                      <Text
                        classes='!ml-2.5 !text-sm text-gray-500 tracking-[-0.1px]'
                        title='Bitdefender Total Security can be downloaded through the link to the left. Please log into the Bitdefender site under Monitoring/ Bitdefender to download additional Bitdefender products such as Premium VPN and Password Manager on available devices.'
                      />
                    </Box>
                  )}
                </ThirdCardItem>
              </Grid>
            ))}
          </Grid>
          <Box className='flex mt-4 p-8 bg-gray-50 rounded-2xl'>
            <img className='w-6 h-6' src={ICONS.inforCircleDisabled} />
            <Box className='!ml-2.5 flex flex-col'>
              <Text
                classes='!text-normal !font-semibold'
                title='Bitdefender Total Security with VPN'
              />
              <Text
                classes='!mt-2.5 !text-sm text-gray-500 tracking-[-0.1px]'
                title='offers complete device security and protection for your Windows, macOS, Android and iOS. It delivers easy device management with Bitdefender Central via web, Android and iOS apps. You receive unlimited VPN traffic for complete online privacy.'
              />
            </Box>
          </Box>
        </Box>
      </CustomTabPanel>
    </Box>
  );
}

export default CustomTabs;
