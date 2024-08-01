import { yupResolver } from '@hookform/resolvers/yup';
import { LoadingButton } from '@mui/lab';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  Typography,
} from '@mui/material';
import { format, parseISO } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import { AnyObject } from 'yup/lib/types';

import { CardWithContainer, IconTableButton, Text } from '../../../components';
import { FormProvider, FormSelect } from '../../../components/form';
import { getAddressThunk } from '../../../redux/address/thunk';
import { getProtectionThunk } from '../../../redux/protection/thunk';
import { getUserThunk } from '../../../redux/user/thunk';
import { ICONS } from '../../../utils';
import { IdentityMonitoringSignals } from '../../../utils/data';
import MonitorPersonalInformationTable from './monitor-personal-information-table';
import MonitoringTable from './monitoring-table';

function IdentityMonitoringTab({
  user,
  address,
  protection,
  getUser,
  getAddress,
  getProtection,
  alert,
}: any) {
  const [identityInformation, setIdentityInformation] = useState<AnyObject[]>(
    [],
  );

  useEffect(() => {
    const data = alert.data
      .filter(
        (_alert: any) =>
          _alert.alertType === 'PERSONAL_INFORMATION' &&
          _alert.action === 'CHANGED',
      )
      .map((_alert: any) => {
        const regex = /^(.*)\s+([A-Z\s]+),\s([A-Z]{2})\s+(\d{5})(-\d{4})?.*$/;
        const match = _alert.meta?.address?.match(regex);
        let optionsData: { title: string; content: string }[] = [];

        if (match) {
          const [, street, city, state] = match;
          optionsData = [
            { title: 'Address', content: street.trim() },
            { title: 'City', content: city.trim() },
            { title: 'State', content: state.trim() },
          ];
        }
        return {
          id: 1,
          alertDate: format(parseISO(_alert.report.date), 'dd/MM/yyyy'),
          alertType: 'SSN Trace',
          source: _alert.bureau,
          message: _alert.message,
          options: {
            type: 'identity',
            optionsData,
          },
        };
      });
    setIdentityInformation(data);
  }, [alert]);

  const [personalInformations, setPersonalInformations] = useState<AnyObject[]>(
    [],
  );
  const [showMore, setShowMore] = useState(false);
  const [expanded, setExpanded] = useState<any[]>([
    {
      id: 0,
      expanded: false,
    },
    {
      id: 1,
      expanded: false,
    },
    {
      id: 2,
      expanded: false,
    },
  ]);

  useEffect(() => {
    getUser();
    getAddress();
    getProtection();
  }, []);

  const handleChangeStatus = (idx: number) => {
    setExpanded((v) =>
      v.map((item, index) => {
        if (index === idx) return { ...item, expanded: !item.expanded };
        return item;
      }),
    );
  };

  const handleChange =
    (idx: number) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded((v) =>
        v.map((item, index) => {
          if (index === idx) return { ...item, expanded: newExpanded };
          return item;
        }),
      );
    };

  const currentCreditMonitoringStatus1 = [
    'File Sharing Networks',
    'Dark Web & Internet Monitoring',
    'SSN Trace',
    'Criminal Records Monitoring',
  ];
  const currentCreditMonitoringStatus2 = [
    'Synthetic ID Theft',
    'Application Monitoring',
    'Change of Address Monitoring',
    'Enhanced Application Monitoring',
  ];

  useEffect(() => {
    setPersonalInformations([
      {
        id: 1,
        title: 'Profile Information',
        editStatus: true,
        tableData: [
          {
            option: 'FullName',
            content: `${user.data.firstName} ${user.data.lastName}`,
          },
          {
            option: 'Address',
            content: `${address.data.street}, ${address.data.city}, ${address.data.state}, ${address.data.country}, ${address.data.zipCode}`,
          },
          {
            option: 'Date of Birth',
            content: format(parseISO(user.data?.birthDate), 'dd/MM/yyyy'),
          },
          {
            option: 'SSN',
            content: `${user.data.ssn}`,
          },
        ],
      },
      {
        id: 2,
        title: 'Other Monitoring Information',
        editStatus: false,
        tableData: [
          ...(protection?.data?.emails?.map((_data: any) => ({
            option: 'Email',
            content: _data,
            field: 'emails',
          })) || []),
          ...(protection?.data?.phoneNumbers?.map((_data: any) => ({
            option: 'Phone number',
            content: _data,
            field: 'phoneNumbers',
          })) || []),
          ...(protection?.data?.medicalIds?.map((_data: any) => ({
            option: 'Medical ID',
            content: _data,
            field: 'medicalIds',
          })) || []),
          ...(protection?.data?.drivingLicences?.map((_data: any) => ({
            option: 'Driving License',
            content: _data,
            field: 'drivingLicences',
          })) || []),
          ...(protection?.data?.passports?.map((_data: any) => ({
            option: 'Passport',
            content: _data,
            field: 'passports',
          })) || []),
        ],
      },
      {
        id: 3,
        title: 'Add/Update Monitoring Information',
      },
    ]);
  }, [user.data, address.data, protection.data]);

  const defaultValues = {
    state: '',
  };

  const states = [
    {
      value: 'Type',
      label: 'Type',
    },
  ];
  const IdentityInformationSchema = Yup.object().shape({});

  const methods = useForm({
    resolver: yupResolver(IdentityInformationSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async () => {};

  return (
    <CardWithContainer>
      <Box className='flex flex-col gap-10'>
        <Box className='flex flex-col gap-6'>
          <Box className='md:h-[46px] flex items-center'>
            <Text title='Identity Monitoring' kind='title1' />
          </Box>
          <Box className='flex flex-col gap-4'>
            <Text
              title='AIIDPRO 24-hour automated identity monitoring service offers you continuous protection, so you can identify risks that your identity may have been compromised. This service monitors services that do not typically show up on your credit report for increased protection. Since they are not part of traditional credit monitoring services, they may be harder to detect and thus higher risk.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          {showMore && (
            <Box className='flex flex-col gap-6'>
              <Text
                title='With our identity monitoring service, you will receive prompt email notification of suspicious activity related to your identity that could signal identity theft. These include:'
                kind='comment'
                classes='!text-gray-500'
              />
              <Box className='flex flex-col pl-2 '>
                {IdentityMonitoringSignals.map((signal) => (
                  <Box className='flex flex-col' key={signal.id}>
                    <Box className='flex flex-row gap-3 items-center'>
                      <Box className='w-1 h-1 rounded-full bg-gray-500' />
                      <Text
                        title={signal.title}
                        kind='comment'
                        classes='!text-gray-500'
                      />
                    </Box>
                    <Box className='flex ml-6 flex-col'>
                      {signal.children &&
                        signal.children.map((childrenItem, index) => (
                          <Box
                            className='flex flex-row gap-3 items-center'
                            key={`${`keys${index}`}`}
                          >
                            <Box className='w-1 h-1 rounded-full bg-gray-500' />
                            <Text
                              title={childrenItem}
                              kind='comment'
                              classes='!text-gray-500'
                            />
                          </Box>
                        ))}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}
          <Box
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col cursor-pointer gap-6 ${showMore ? 'mb-4' : 'mb-3'}`}
          >
            {showMore && (
              <Link to='https://www.identityiq.com/'>
                <Typography
                  component='span'
                  className='!text-base break-all !-tracking-[0.1px] !text-gray-500'
                >
                  Once you receive an email message alerting you of a change,
                  simply log on to your AIIDPRO account to view a list of recent
                  Identity Alerts.
                </Typography>
              </Link>
            )}
            <Text
              title={`${showMore ? 'Show Less' : 'Show More'}`}
              kind='comment'
              classes='!inline underline underline-offset-2 text-green-500 !font-semibold'
            />
          </Box>
          <Box className='flex flex-col gap-10'>
            <Box className='flex flex-col gap-8'>
              <Text
                title='Your current credit monitoring status'
                kind='caption'
                classes='!font-semibold'
              />
              <Box className='flex flex-col lg:flex-row gap-4 lg:gap-14'>
                <Box className='flex flex-col gap-4 md:w-[380px]'>
                  {currentCreditMonitoringStatus1.map((item, index) => (
                    <Box
                      className='flex flex-col gap-4'
                      key={`${`key${index}`}`}
                    >
                      <Box className='flex flex-row justify-between !text-sm items-center'>
                        <Text
                          title={item}
                          kind='comment'
                          classes='!text-gray-500'
                        />
                        <Box className='flex flex-row items-center h-7 gap-2.5 px-2 py-1 rounded-2xl !bg-[#F4F9EF]'>
                          <Box className='w-2 h-2 rounded-full !bg-green-500' />
                          Active
                        </Box>
                      </Box>
                      <Divider className='!border-gray-100' />
                    </Box>
                  ))}
                </Box>
                <Box className='flex flex-col gap-4 md:w-[380px]'>
                  {currentCreditMonitoringStatus2.map((item, index) => (
                    <Box
                      className='flex flex-col gap-4'
                      key={`${`key${index}`}`}
                    >
                      <Box className='flex flex-row justify-between !text-sm items-center'>
                        <Text
                          title={item}
                          kind='comment'
                          classes='!text-gray-500'
                        />
                        <Box className='flex flex-row items-center h-7 gap-2.5 px-2 py-1 rounded-2xl !bg-[#F4F9EF]'>
                          <Box className='w-2 h-2 rounded-full !bg-green-500' />
                          Active
                        </Box>
                      </Box>
                      <Divider className='!border-gray-100' />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
            <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
              <MonitoringTable data={identityInformation} />
            </CardWithContainer>
          </Box>
        </Box>
        <Box className='flex flex-col w-full gap-6'>
          <Box className='flex flex-col gap-4'>
            <Text
              title='Monitor Your Personal Information'
              kind='caption'
              classes='!font-semibold'
            />
            <Text
              title='We automatically monitor the following data elements from your enrollment profile. You can add other items you would like us to monitor below.'
              kind='comment'
              classes='!text-gray-500'
            />
          </Box>
          <Box
            className='flex flex-col w-full rounded-3xl gap-6'
            data-aos='fade-up'
          >
            {personalInformations.map((item, index) => (
              <Box className='flex w-full' key={item.id} data-aos='fade-up'>
                <Accordion
                  slotProps={{ transition: { timeout: 400 } }}
                  key={item.id}
                  expanded={expanded[index].expanded}
                  onChange={handleChange(index)}
                  className={` !bg-gray-50 ${!expanded[index].expanded && 'hover:!bg-gray-100'} !rounded-3xl !m-0  flex flex-col px-4 md:!px-8 !py-4 !shadow-none !justify-center w-full`}
                >
                  <AccordionSummary
                    aria-controls='panel2-content'
                    id='panel2-header'
                    className='w-full !min-h-fit !h-fit !mx-0 !px-0'
                    sx={{
                      '& .MuiAccordionSummary-content': {
                        margin: '0 !important',
                      },
                      '& .MuiAccordionSummary-root': {
                        margin: '0 !important',
                        paddingLeft: '0 !important',
                        paddingRight: '0 !important',
                      },
                      '& .MuiAccordionDetails-root': {
                        padding: '0 !important',
                      },
                      '& .MuiPaper-elevation': {
                        margin: '0 !important',
                      },
                    }}
                  >
                    <Box className='flex flex-row justify-between w-full items-center'>
                      <Text
                        title={item.title}
                        kind='caption'
                        classes='!text-gray-800 flex-1'
                      />
                      <IconTableButton
                        icon={
                          expanded[index].expanded
                            ? ICONS.minusWhiteIcon
                            : ICONS.plusDarkIcon
                        }
                        iconClasses='w-4 !h-4'
                        classes={`!w-[52px] !h-[52px] !p-0 ${expanded[index].expanded ? '!bg-red-500' : '!bg-white '} !rounded-2xl !min-w-fit`}
                        onAction={() => handleChangeStatus(index)}
                      />
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box className='pt-6'>
                      <Box className='md:ml-2 w-full'>
                        {item.tableData ? (
                          <MonitorPersonalInformationTable
                            data={item.tableData}
                            edit={item.editStatus}
                          />
                        ) : (
                          <FormProvider
                            methods={methods}
                            onSubmit={handleSubmit(onSubmit)}
                          >
                            <Box className='-ml-2 flex flex-col w-[300px] gap-4'>
                              <FormSelect
                                name='state'
                                label='State'
                                color='secondary'
                                data={states}
                              />
                              <LoadingButton
                                fullWidth
                                size='large'
                                type='submit'
                                variant='contained'
                                className='!h-12 !bg-black !text-white hover:!bg-red-500 !w-[82px] !text-sm'
                                loading={isSubmitting}
                              >
                                Save
                              </LoadingButton>
                            </Box>
                          </FormProvider>
                        )}
                      </Box>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </CardWithContainer>
  );
}

export default connect(
  ({ user, address, protection }) => ({
    user,
    address,
    protection,
  }),
  {
    getUser: getUserThunk,
    getAddress: getAddressThunk,
    getProtection: getProtectionThunk,
  },
)(IdentityMonitoringTab);
