// eslint-disable @typescript-eslint/dot-notation
import { Button } from '@mui/base';
import { Box, MenuItem, TextField, Tooltip, Typography } from '@mui/material';
import { format, parseISO } from 'date-fns';
import domToPdf from 'dom-to-pdf';
import numeral from 'numeral';
import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useReactToPrint } from 'react-to-print';
import { AnyObject } from 'yup/lib/types';

import {
  CardWithContainer,
  CommonButton,
  IconButton,
  Image,
  Text,
} from '../../../../components';
import LoadingScreen from '../../../../components/LoadingScreen';
import SubText from '../../../../components/SubText';
import useResponsive from '../../../../hooks/useResponsive';
import {
  getReportByIdThunk,
  getReportThunk,
  listReportsThunk,
} from '../../../../redux/report/thunk';
import {
  COLORS,
  getBureausValue,
  groupAccounts,
  ICONS,
} from '../../../../utils';
import { creditPopupInformations } from '../../../../utils/data';
import CreditReportContactTable from './credit-report-contact-table';
import CreditReportInquiresTable from './credit-report-inquires-table';
import CreditReportTable from './credit-report-table';
import TwoYearPaymentHistoryTable from './two-year-payment-history-table';

const CreditReports = React.memo((props: AnyObject) => {
  const { getReport, listReports, getReportById, report } = props;
  const options = [
    'Credit Score',
    'Summary',
    'Account History',
    'Inquiries',
    'Creditor Contacts',
  ];
  const [changeItem, setChangeItem] = useState<string>('');
  const [open, setOpen] = React.useState(false);
  const [availableReports, setAvailableReports] = React.useState<any[]>([]);
  const contentToPrint = React.useRef(null);

  const handleChangeOption = (type: string) => {
    if (changeItem === type) {
      setChangeItem('');
    } else {
      setChangeItem(type);
      const section = document.getElementById(type);
      const offset = 120;
      if (section) {
        const sectionPosition =
          section.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: sectionPosition, behavior: 'smooth' });
      }
    }
  };

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    setOpen(true);
  };

  const [reportDataSelected, setReportData] = React.useState({
    name: '',
    reference: '',
    date: '',
  });
  const [statementData, setStatementData] = React.useState({
    transUnion: '',
    experian: '',
    equifax: '',
  });
  const [creditScoreData, setCreditScoreData] = React.useState<AnyObject[]>([]);
  const [riskFactorsData, setRiskFactorsData] = React.useState<AnyObject>({
    transUnion: [],
    experian: [],
    equifax: [],
  });
  const [accountsData, setAccountsData] = React.useState<AnyObject[]>([]);
  const [creditSummaryData, setCreditSummaryData] = React.useState<AnyObject[]>(
    [],
  );
  const [personalInformationData, setPersonalInformationData] = React.useState<
    AnyObject[]
  >([]);
  const [inquiriesData, setInquiriesData] = React.useState([]);
  const [creditorData, setCreditorData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [downloadingReport, setDownloadingReport] = React.useState(false);

  const [selectedReport, setSelectedReport] = React.useState<number>();

  const isDesktop = useResponsive('up', 'md');

  useEffect(() => {
    listReports();
    getReport();
  }, []);

  const processReportData = (_reportDataSelected: AnyObject) => {
    setLoading(true);

    setReportData({
      name: _reportDataSelected?.data?.name,
      reference: _reportDataSelected?.data?.reference,
      date: format(parseISO(_reportDataSelected?.data?.date), 'dd/MM/yyyy'),
    });

    setStatementData({
      transUnion: _reportDataSelected?.statements?.find(
        (data: any) => data.bureau === 'TransUnion',
      )?.statement,
      experian: _reportDataSelected?.statements?.find(
        (data: any) => data.bureau === 'Experian',
      )?.statement,
      equifax: _reportDataSelected?.statements?.find(
        (data: any) => data.bureau === 'Equifax',
      )?.statement,
    });

    setPersonalInformationData(
      [
        {
          title: 'Credit Report Date',
          data: (_data: any) => _reportDataSelected.date,
        },
        {
          title: 'Name',
          data: (_data: any) => `${_data.name}`,
        },
        {
          title: 'Also Known As',
          data: (_data: any) => `${_data.knownAs}` || '-',
        },
        {
          title: 'Former',
          data: (_data: any) => `${_data.former}` || '-',
        },
        {
          title: 'Date of Birth',
          data: (_data: any) => {
            try {
              return format(parseISO(_data.dateOfBirth), 'dd/MM/yyyy');
            } catch (e) {
              return _data.dateOfBirth || '-';
            }
          },
        },
        {
          title: 'Current Address(es)',
          data: (_data: any) => `${_data.currentAddresses}` || ['-'],
        },
        {
          title: 'Previous Address(es)',
          data: (_data: any) => `${_data.previousAddresses}` || ['-'],
        },
        {
          title: 'Employers',
          data: (_data: any) => `${_data.employers}` || ['-'],
        },
      ].map((_data, indux) => ({
        id: indux,
        option: _data.title,
        data: getBureausValue(
          _reportDataSelected?.personalInformation,
          _data.data,
        ),
      })),
    );

    setCreditScoreData(
      [
        { title: 'Credit Score', data: (data: any) => `${data.score}` },
        { title: 'Lender Rank', data: (data: any) => data.lenderRank },
        {
          title: 'Score Scale',
          data: (data: any) => `${data.minScore}-${data.maxScore}`,
        },
      ].map((_data, indux) => ({
        id: indux,
        option: _data.title,
        data: getBureausValue(_reportDataSelected?.scores, _data.data),
      })),
    );

    setRiskFactorsData(
      getBureausValue(_reportDataSelected?.scores, (data: any) => {
        const riskFactors = [
          ...new Set(
            data.riskFactor.split(' [-] [+] ').map((phrase: string) => {
              const phrases = phrase.split('.');
              return {
                title: `${phrases.shift()}.`?.trim(),
                details: phrases.join('. ').trim(),
              };
            }),
          ),
        ].filter((_data: any) => _data && _data.title.length > 1);
        if (riskFactors.length === 0) {
          return [
            {
              title: '-',
            },
          ];
        }
        return riskFactors;
      }),
    );

    setAccountsData(
      groupAccounts(_reportDataSelected?.accounts)
        .sort((account1, account2) => {
          return `${account2[0].dateOpened}`.localeCompare(
            account1[0].dateOpened,
          );
        })
        .map((accounts, index) => ({
          id: index,
          option: accounts[0].creditor,
          data: [
            {
              title: 'Account#',
              data: (_data: any) => `${_data.number}` || '-',
            },
            {
              title: 'Account Type',
              data: (_data: any) => `${_data.type}` || '-',
            },
            {
              title: 'Account Type - Detail',
              data: (_data: any) => `${_data.typeDetail}` || '-',
            },
            {
              title: 'Bureau Code',
              data: (_data: any) => `${_data.bureauCode}` || '-',
            },
            {
              title: 'Account Status',
              data: (_data: any) => `${_data.status}` || '-',
            },
            {
              title: 'Monthly Payment',
              data: (_data: any) =>
                numeral(_data.monthlyPayment).format('$0,0.00') || '-',
            },
            {
              title: 'Date Opened',
              data: (_data: any) => {
                try {
                  return format(parseISO(_data.dateOpened), 'dd/MM/yyyy');
                } catch (e) {
                  return _data.dateOpened || '-';
                }
              },
            },
            {
              title: 'Balance',
              data: (_data: any) =>
                numeral(_data.balance).format('$0,0.00') || '-',
            },
            {
              title: 'No. of Months (terms)',
              data: (_data: any) => `${_data.termMonths}` || '-',
            },
            {
              title: 'High Credit',
              data: (_data: any) =>
                numeral(_data.highCredit).format('$0,0.00') || '-',
            },
            {
              title: 'Credit Limit',
              data: (_data: any) =>
                numeral(_data.creditLimit).format('$0,0.00') || '-',
            },
            {
              title: 'Past Due',
              data: (_data: any) =>
                numeral(_data.pastDue).format('$0,0.00') || '-',
            },
            {
              title: 'Payment Status',
              data: (_data: any) => `${_data.paymentStatus}` || '-',
            },
            {
              title: 'Last Reported',
              data: (_data: any) => {
                try {
                  return format(parseISO(_data.lastReported), 'dd/MM/yyyy');
                } catch (e) {
                  return _data.lastReported || '-';
                }
              },
            },
            {
              title: 'Comments',
              data: (_data: any) => `${_data.comments}` || '-',
            },
            {
              title: 'Date Last Active',
              data: (_data: any) => {
                try {
                  return format(parseISO(_data.lastActive), 'dd/MM/yyyy');
                } catch (e) {
                  return _data.lastActive || '-';
                }
              },
            },
            {
              title: 'Date of Last Payment',
              data: (_data: any) => {
                try {
                  return format(parseISO(_data.lastPayment), 'dd/MM/yyyy');
                } catch (e) {
                  return _data.lastPayment || '-';
                }
              },
            },
          ].map((_data, indux) => ({
            id: indux,
            option: _data.title,
            data: getBureausValue(accounts, _data.data),
          })),
          twoYearPaymentHistoryData: [
            getBureausValue(
              accounts,
              (_data: any) =>
                _data?.paymentHistory?.map((history: any) => ({
                  month: history.month.toUpperCase(),
                  year: `${history.year}`,
                  value: `${history.status}`.toUpperCase(),
                })) || [],
              [],
            ),
          ],
        })),
    );

    setCreditSummaryData(
      [
        {
          title: 'Total Accounts',
          data: (_data: any) => `${_data.totalAccounts}`,
        },
        {
          title: 'Open Accounts',
          data: (_data: any) => `${_data.openAccounts}`,
        },
        {
          title: 'Closed Accounts',
          data: (_data: any) => `${_data.closedAccounts}`,
        },
        {
          title: 'Delinquent',
          data: (_data: any) => `${_data.delinquentAccounts}`,
        },
        {
          title: 'Derogatory',
          data: (_data: any) => `${_data.derogatoryAccounts}`,
        },
        {
          title: 'Collection',
          data: (_data: any) => `${_data.collection}`,
        },
        {
          title: 'Balances',
          data: (_data: any) => numeral(_data.balance).format('$0,0.00'),
        },
        {
          title: 'Payments',
          data: (_data: any) => numeral(_data.payments).format('$0,0.00'),
        },
        {
          title: 'Public Records',
          data: (_data: any) => `${_data.publicRecords}`,
        },
        {
          title: 'Inquiries(2 years)',
          data: (_data: any) => `${_data.inquiries}`,
        },
      ].map((_data, indux) => ({
        id: indux,
        option: _data.title,
        data: getBureausValue(_reportDataSelected?.summary, _data.data),
      })),
    );

    setInquiriesData(
      _reportDataSelected?.inquiries?.map((data: any, index: number) => ({
        id: index,
        option: data.creditor,
        data: {
          typeOfBusiness: data.type,
          dateOfInquiry: format(parseISO(data.date), 'dd/MM/yyyy'),
          CreditBureau: data.bureau,
        },
      })) || [],
    );

    setCreditorData(
      _reportDataSelected?.creditors?.map((data: any, index: number) => ({
        id: index,
        option: data.name,
        data: {
          Address: [data.address],
          phoneNumber: data.phone,
        },
      })) || [],
    );
    setLoading(false);
  };

  useMemo(() => {
    if (report.data.data && !reportDataSelected.reference) {
      processReportData(report.data);
    }
  }, [report.data]);

  useEffect(() => {
    if (report.list) {
      setAvailableReports(
        report.list?.map((list: AnyObject) => ({ data: list.data })),
      );
    }
    if (selectedReport) {
      const reportDataFound = report.list.find(
        (list: AnyObject) => list.data.id === selectedReport,
      );
      if (reportDataFound.personalInformation)
        processReportData(reportDataFound);
    }
  }, [report.list]);

  useEffect(() => {
    if (selectedReport) {
      getReportById({ reportId: selectedReport });
      setLoading(true);
    }
  }, [selectedReport]);

  const downloadPDF = async () => {
    setDownloadingReport(true);

    const html = document.getElementById('report-content');

    if (html) {
      html.style.padding = '20px';

      const excludeElement = html.querySelector(
        '#excludeFromPdf',
      ) as HTMLElement;
      if (excludeElement) {
        excludeElement.style.display = 'none';
      }

      domToPdf(
        html,
        { filename: 'report.pdf', compression: 'MEDIUM' },
        function () {
          setDownloadingReport(false);
        },
      );
    }
  };

  // TODO: to be fixed later
  const refreshPage = () => {
    window.location.reload();
  };

  const handlePrint = useReactToPrint({
    documentTitle: 'Print This Document',
    removeAfterPrint: true,
  });

  const handleChangeSelectedReport = (event: { target: { value: string } }) => {
    setSelectedReport(+event.target.value);
  };

  return (
    <CardWithContainer classes='!gap-0'>
      <Box className='flex lg:flex-row flex-col justify-between md:items-end md:gap-0 gap-6 mb-6'>
        <Text
          kind='title'
          title='Credit Report'
          classes='hidden md:flex !-tracking-[0px]'
        />
        <Text
          title='Credit Report'
          classes='!text-2xl !font-semibold flex md:hidden !-tracking-[0.12px]'
        />
        <Box className='flex md:flex-row flex-col gap-4 '>
          {availableReports[0]?.data?.id && (
            <TextField
              select
              InputLabelProps={{
                style: {
                  fontSize: 14,
                },
              }}
              defaultValue={availableReports[0]?.data?.id}
              onChange={handleChangeSelectedReport}
              className='!tracking-[0px]'
              sx={{
                '& .MuiSelect-select': {
                  fontSize: 14,
                },
                '& .MuiInputBase-root': {
                  height: '48px',
                  paddingRight: '43px',
                  '& .MuiSelect-icon': {
                    marginRight: '14px',
                  },
                },
                '& .MuiOutlinedInput-root': {
                  '&.Mui-focused fieldset': {
                    borderColor: COLORS.green500,
                    borderWidth: 1,
                  },
                },
                '& .MuiInputBase-input': {
                  paddingLeft: 2,
                },
              }}
            >
              {availableReports?.map((option: AnyObject) => (
                <MenuItem key={option.data.id} value={option.data.id}>
                  {`${format(parseISO(option.data.date), 'dd/MM/yyyy')} - 3B`}
                </MenuItem>
              ))}
            </TextField>
          )}
          <Box>
            <CommonButton
              title='Refresh'
              kind='gray'
              icon={ICONS.roateIcon}
              iconClasses='w-4 h-4 !mr-2'
              classes='!px-4'
              onAction={() => {
                refreshPage();
              }}
            />
          </Box>
          <Box>
            <CommonButton
              title='Print this page'
              kind='gray'
              icon={ICONS.printIcon}
              iconClasses='w-4 h-4 !mr-2'
              classes='!px-4'
              onAction={() => {
                handlePrint(null, () => contentToPrint.current);
              }}
            />
          </Box>
          <Box>
            <CommonButton
              title='Download this report'
              kind='gray'
              icon={ICONS.downloadIcon}
              iconClasses='w-4 h-4 !mr-2'
              classes='!px-4'
              onAction={downloadPDF}
              loading={downloadingReport}
              disabled={downloadingReport}
            />
          </Box>
        </Box>
      </Box>
      {!report.data.data || !availableReports.length || loading ? (
        <LoadingScreen isFullScreen={false} />
      ) : (
        <Box>
          <Box className='flex flex-col gap-[14px] mb-[56px]'>
            <Text
              title='Credit reports are key to helping you confidently protect and manage your identity. 
          You can rest assured - reviewing your report does not negatively impact your standing or score. '
              classes='!text-gray-500 pt-[1px]'
            />
            <Box>
              <Button className='!text-green-500 !font-semibold underline underline-offset-2'>
                Show more
              </Button>
            </Box>
          </Box>

          <div id='report-content' ref={contentToPrint}>
            <Box className='flex flex-col !gap-6 mt-[1px]'>
              <Box className='flex !mb-4'>
                <Text
                  title={reportDataSelected?.name}
                  kind='subtitle'
                  classes='!tracking-[0px] !-mt-[1px]'
                />
              </Box>
              <Box className='flex md:flex-row flex-col md:gap-8 gap-2'>
                <Typography
                  component='span'
                  className='!text-sm break-all !-tracking-[0.1px]'
                >
                  <SubText
                    title='Reference #:'
                    kind='content'
                    classes='!ml-0 !mr-2 !font-semibold !-tracking-[0.1px]'
                  />
                  {reportDataSelected.reference}
                </Typography>
                <Typography
                  component='span'
                  className='!text-sm break-all !-tracking-[0.1px]'
                >
                  <SubText
                    title='Report Date:'
                    kind='content'
                    classes='!ml-0 !mr-2 !font-semibold !-tracking-[0.1px]'
                  />
                  {reportDataSelected.date}
                </Typography>
              </Box>
              <Box className='flex md:flex-row flex-wrap gap-2'>
                {options.map((item) => (
                  <Box key={item}>
                    {/* <CommonButton
                title={item}
                classes={`${changeItem === item ? '!bg-black !text-white hover:!bg-[#363535]' : '!bg-gray-100 hover:!bg-gray-150'} !rounded-3xl !px-6 !py-[14px]`}
                onAction={() => handleChangeOption(item)}
              /> */}
                    <Button
                      className={`${changeItem === item ? '!bg-black !text-white hover:!bg-[#363535]' : '!bg-gray-100 hover:!bg-black hover:!text-white'} !rounded-3xl !px-6 !py-[14px]`}
                      onClick={() => handleChangeOption(item)}
                    >
                      {item}
                    </Button>
                  </Box>
                ))}
              </Box>
              <CardWithContainer
                bg='gray'
                classes='md:!px-2 !px-0 md:!py-2 !py-2 md:!p-2 !gap-[64px] '
              >
                <Box className='flex flex-col !gap-2'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 h-[73px] flex items-center'>
                    <Text
                      title='Customer Statement'
                      kind='caption'
                      reduce='0'
                    />
                  </Box>
                  <Box className='flex flex-col gap-1'>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-blue !px-4 !py-[14px] min-w-[157px] rounded-2xl'>
                        <Text
                          title='TransUnion:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex !mt-[1px]'
                        />
                        <Text
                          title='TransUnion:'
                          classes=' !text-xs !text-white flex md:hidden'
                        />
                      </Box>
                      <Box className='!py-[14px] !px-4'>
                        <Text
                          title={statementData.transUnion}
                          classes='hidden md:flex !mt-[1px]'
                        />
                        <Text
                          title={statementData.transUnion}
                          classes='flex md:hidden !text-sm'
                        />
                      </Box>
                    </Box>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-pink !px-4 !py-[14px] min-w-[157px] rounded-2xl mt-[72px] md:mt-0'>
                        <Text
                          title='Experian:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex !mt-[1px]'
                        />
                        <Text
                          title='Experian:'
                          classes=' !text-xs !text-white flex md:hidden'
                        />
                      </Box>
                      <Box className='!py-[14px] !px-4'>
                        <Text
                          title={statementData.experian}
                          classes='hidden md:flex !mt-[1px]'
                        />
                        <Text
                          title={statementData.experian}
                          classes='flex md:hidden !text-sm'
                        />
                      </Box>
                    </Box>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-red !px-4 !py-[14px] min-w-[157px] rounded-2xl'>
                        <Text
                          title='Equifax:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex'
                        />
                        <Text
                          title='Equifax:'
                          classes=' !text-xs !text-white flex md:hidden'
                        />
                      </Box>
                      <Box className='!py-[14px] !px-4'>
                        <Text
                          title={statementData.equifax}
                          classes='hidden md:flex'
                        />
                        <Text
                          title={statementData.equifax}
                          classes='flex md:hidden !text-sm'
                        />
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Box className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text
                      title='Personal Information'
                      kind='caption'
                      reduce='0'
                    />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px] md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Below is your personal information as it appears in your credit file. 
                This information includes your legal name, current and previous addresses, employment information and other details.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex'>
                    <CreditReportTable data={personalInformationData} />
                  </Box>
                </Box>

                <Box id='Credit Score' className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text title='Credit Score' kind='caption' reduce='0' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px] md:!items-center md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Your Credit Score is a representation of your overall credit health. 
                  Most lenders utilize some form of credit scoring to help determine your credit worthiness.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex'>
                    <CreditReportTable data={creditScoreData} />
                  </Box>
                </Box>

                <Box className='flex flex-col !gap-2 !-mt-8'>
                  <Box className='!bg-gray-700 !text-white rounded-2xl !px-6 !py-4 h-[54px]'>
                    <Text
                      title='Risk Factors'
                      kind='comment'
                      classes='!tracking-[0.3px]'
                    />
                  </Box>
                  <Box className='flex flex-col gap-1'>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-blue !px-4 !py-[14px] min-w-[157px] rounded-2xl'>
                        <Text
                          title='TransUnion:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex '
                        />
                        <Text
                          title='TransUnion:'
                          classes=' !text-xs !text-white flex md:hidden '
                        />
                      </Box>
                      <Box className='flex flex-col !py-[14px] !gap-2 !px-4'>
                        {riskFactorsData.transUnion.map(
                          (_riskFactor: AnyObject) => (
                            <Box className='flex flex-row gap-2 md:items-center'>
                              <Text
                                title={_riskFactor.title}
                                kind='tableComment'
                              />
                              {_riskFactor.details && (
                                <Tooltip
                                  title={
                                    <Typography variant='body2' sx={{ p: 2 }}>
                                      {_riskFactor.details}
                                    </Typography>
                                  }
                                  placement='right'
                                >
                                  <Box>
                                    <Image
                                      source={ICONS.inforCircleDisabled}
                                      classes='w-[16px] h-[16px] mt-0.5 md:!-mt-0.5'
                                    />
                                  </Box>
                                </Tooltip>
                              )}
                            </Box>
                          ),
                        )}
                      </Box>
                    </Box>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-pink !px-4 !py-[14px] min-w-[157px] rounded-2xl'>
                        <Text
                          title='Experian:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex'
                        />
                        <Text
                          title='Experian:'
                          classes=' !text-xs !text-white flex md:hidden'
                        />
                      </Box>
                      <Box className='flex flex-col !py-[14px] !gap-2 !px-4'>
                        {riskFactorsData.experian.map(
                          (_riskFactor: AnyObject) => (
                            <Box className='flex flex-row gap-2 md:items-center'>
                              <Text
                                title={_riskFactor.title}
                                kind='tableComment'
                              />
                              {_riskFactor.details && (
                                <Tooltip
                                  title={
                                    <Typography variant='body2' sx={{ p: 2 }}>
                                      {_riskFactor.details}
                                    </Typography>
                                  }
                                  placement='right'
                                >
                                  <Box>
                                    <Image
                                      source={ICONS.inforCircleDisabled}
                                      classes='w-[16px] h-[16px] mt-0.5 md:!-mt-0.5'
                                    />
                                  </Box>
                                </Tooltip>
                              )}
                            </Box>
                          ),
                        )}
                      </Box>
                    </Box>
                    <Box className='flex md:flex-row flex-col'>
                      <Box className='!bg-chart-red !px-4 !py-[14px] min-w-[157px] rounded-2xl'>
                        <Text
                          title='Equifax:'
                          kind='comment'
                          classes='!font-semibold !text-white hidden md:flex'
                        />
                        <Text
                          title='Equifax:'
                          classes=' !text-xs !text-white flex md:hidden'
                        />
                      </Box>
                      <Box className='!py-[14px] !px-4'>
                        <Box className='flex flex-col !gap-2'>
                          {riskFactorsData.equifax.map(
                            (_riskFactor: AnyObject) => (
                              <Box className='flex flex-row gap-2 md:items-center'>
                                <Text
                                  title={_riskFactor.title}
                                  kind='tableComment'
                                />
                                {_riskFactor.details && (
                                  <Tooltip
                                    title={
                                      <Typography variant='body2' sx={{ p: 2 }}>
                                        {_riskFactor.details}
                                      </Typography>
                                    }
                                    placement='right'
                                  >
                                    <Box>
                                      <Image
                                        source={ICONS.inforCircleDisabled}
                                        classes='w-[16px] h-[16px] mt-0.5 md:!-mt-0.5'
                                      />
                                    </Box>
                                  </Tooltip>
                                )}
                              </Box>
                            ),
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box className='flex flex-col gap-5 md:!px-6 !px-2 !py-5'>
                      <Text
                        title={`The score(s) on your AIIDPRO credit report (using the VantageScore® 3.0 model) are provided 
                  as a tool to help you understand how lenders may view the data contained in your credit reports and evaluate your credit risk. 
                  We provide these scores solely for educational purposes. AIIDPRO does not offer credit; delivery of these scores does not qualify you for any loan. 
                  The scoring model your lender uses may be different than the VantageScore® 3.0. As a result, the score and score factors we have delivered may show differences 
                  when compared to the score and score factors produced by your lender's scoring model. 
                  Please also understand that lenders use multiple sources of information when underwriting a loan and making lending decisions. 
                  Credit scores are just one factor that may be used and each lender will have different criteria they consider`}
                        kind='content'
                        classes='!text-gray-500'
                      />
                      <Text
                        title={`AIIDPRO provides informational materials along with your credit report(s) and score(s) 
                  these materials are educational in nature and intended to broaden your understanding of how credit scoring works. 
                  They should not be construed as advice in handling your financial problems or making financial decisions. 
                  If you are having trouble keeping up with your bill payments or experiencing other financial difficulties, 
                  please contact a non-profit credit counseling service for assistance. These materials are for educational purposes only.`}
                        kind='content'
                        classes='!text-gray-500'
                      />
                    </Box>
                  </Box>
                </Box>

                <Box id='Summary' className='flex flex-col mt-3'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text title='Summary' kind='caption' reduce='0' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-2 md:!items-center md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Below is an overview of your present and past credit status including open and closed accounts and balance information.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex'>
                    <CreditReportTable data={creditSummaryData} />
                  </Box>
                </Box>

                <Box id='Account History' className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text title='Account History' kind='caption' reduce='0' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px] md:!items-center  md:!px-6 !py-4 !mb-[48px]'>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Information on accounts you have opened in the past is displayed below.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex flex-col !gap-14'>
                    {accountsData.map((item) => (
                      <Box className='flex flex-col !gap-6' key={item.id}>
                        <Box className='flex flex-col !gap-2 '>
                          <Box className='!bg-gray-700 !text-white rounded-2xl !px-6 !py-4 !h-[54px]'>
                            <Text
                              title={item.option}
                              kind='comment'
                              classes='!tracking-[0.4px]'
                            />
                          </Box>
                          <Box className='flex'>
                            <CreditReportTable data={item.data} />
                          </Box>
                        </Box>

                        {isDesktop ? (
                          <Box className='hidden md:flex flex-col overflow-auto'>
                            <Box className='relative md:static w-max'>
                              <Box className='rounded-t-md !px-6 !py-2 !bg-gray-500 items-center !text-white flex flex-row justify-between min-w-[1280px]'>
                                <Text
                                  title='Two-Year payment history'
                                  kind='content'
                                  classes='!text-white !tracking-[0.1px]'
                                />
                                <Tooltip
                                  title={
                                    <Box className='z-50 rounded-lg relative overflow-auto bg-white '>
                                      <Box className='flex flex-col gap-6 px-2 py-7 relative'>
                                        <Box className='flex flex-col gap-6'>
                                          <Box className='flex flex-row gap-10 w-full '>
                                            <Box className='leftSection  flex flex-col gap-4'>
                                              {creditPopupInformations.leftSection.map(
                                                (sItem) => (
                                                  <Box
                                                    className='flex flex-row gap-2 items-center'
                                                    key={sItem.id}
                                                  >
                                                    <Box
                                                      className={`${sItem.bgColor} flex !w-9 h-[29px] items-center justify-center`}
                                                    >
                                                      <Text
                                                        title={sItem.label}
                                                        classes='!text-xs !text-white !font-semibold'
                                                      />
                                                    </Box>
                                                    <Text
                                                      title={sItem.description}
                                                      kind='content'
                                                      classes=' !text-black'
                                                    />
                                                  </Box>
                                                ),
                                              )}
                                            </Box>
                                            <Box className='rightSection flex flex-col gap-4'>
                                              {creditPopupInformations.rightSection.map(
                                                (sItem) => (
                                                  <Box
                                                    className='flex flex-row gap-2 items-center'
                                                    key={sItem.id}
                                                  >
                                                    <Box
                                                      className={`${sItem.bgColor} flex !w-9 h-[29px] items-center justify-center`}
                                                    >
                                                      <Text
                                                        title={sItem.label}
                                                        classes={`!text-xs ${sItem.label === '180' ? '!text-black' : '!text-white'}  !font-semibold`}
                                                      />
                                                    </Box>
                                                    <Text
                                                      title={sItem.description}
                                                      kind='content'
                                                      classes=' !text-black'
                                                    />
                                                  </Box>
                                                ),
                                              )}
                                            </Box>
                                          </Box>
                                          <Text
                                            title='*Sometimes the credit bureaus do not have information from a particular month on file.'
                                            kind='content'
                                            classes='text-gray-500'
                                          />
                                        </Box>
                                        <IconButton
                                          icon={ICONS.popupCloseIcon}
                                          classes='w-6 h-6 absolute top-4 right-4'
                                          onAction={() => handleTooltipClose()}
                                        />
                                      </Box>
                                    </Box>
                                  }
                                  PopperProps={{
                                    disablePortal: true,
                                  }}
                                  open={open}
                                  className=' '
                                  placement='left-end'
                                  arrow
                                  componentsProps={{
                                    tooltip: {
                                      sx: {
                                        minWidth: 488,
                                        bottom: 200,
                                        bgcolor: COLORS.white,
                                        '& .MuiTooltip-arrow': {
                                          color: COLORS.white,
                                          top: '200px !important',
                                        },
                                      },
                                    },
                                  }}
                                >
                                  <Box
                                    className='flex flex-row gap-1 cursor-pointer'
                                    onClick={handleTooltipOpen}
                                  >
                                    <Image
                                      source={ICONS.infoCircleTwoYearIcon}
                                      classes='w-4 h-4'
                                    />
                                    <Text
                                      title='Information'
                                      classes='!text-xs !text-white underline underline-offset-2'
                                    />
                                  </Box>
                                </Tooltip>
                              </Box>
                              <TwoYearPaymentHistoryTable
                                data={item.twoYearPaymentHistoryData}
                              />
                            </Box>
                          </Box>
                        ) : (
                          <Box className='relative flex md:hidden flex-col mb-[180px]'>
                            <Box className='absolute w-full top-0 overflow-x-auto overflow-y-hidden pt-52 pb-24 -mt-52 ab-tooltip'>
                              <Box className='w-max overflow-auto'>
                                <Box className='rounded-t-md !px-6 !py-2 !bg-gray-500 items-center !text-white flex flex-row justify-between min-w-[1280px]'>
                                  <Text
                                    title='Two-Year payment history'
                                    kind='content'
                                    classes='!text-white'
                                  />
                                  <Tooltip
                                    title={
                                      <Box className='z-50 rounded-lg relative overflow-auto bg-white '>
                                        <Box className='flex flex-col gap-6 px-2 py-7 relative'>
                                          <Box className='flex flex-col gap-6'>
                                            <Box className='flex flex-row gap-10 w-full '>
                                              <Box className='leftSection  flex flex-col gap-4'>
                                                {creditPopupInformations.leftSection.map(
                                                  (sItem) => (
                                                    <Box
                                                      className='flex flex-row gap-2 items-center'
                                                      key={sItem.id}
                                                    >
                                                      <Box
                                                        className={`${sItem.bgColor} flex !w-9 h-[29px] items-center justify-center`}
                                                      >
                                                        <Text
                                                          title={sItem.label}
                                                          classes='!text-xs !text-white !font-semibold'
                                                        />
                                                      </Box>
                                                      <Text
                                                        title={
                                                          sItem.description
                                                        }
                                                        kind='content'
                                                        classes=' !text-black'
                                                      />
                                                    </Box>
                                                  ),
                                                )}
                                              </Box>
                                              <Box className='rightSection flex flex-col gap-4'>
                                                {creditPopupInformations.rightSection.map(
                                                  (sItem) => (
                                                    <Box
                                                      className='flex flex-row gap-2 items-center'
                                                      key={sItem.id}
                                                    >
                                                      <Box
                                                        className={`${sItem.bgColor} flex !w-9 h-[29px] items-center justify-center`}
                                                      >
                                                        <Text
                                                          title={sItem.label}
                                                          classes={`!text-xs ${sItem.label === '180' ? '!text-black' : '!text-white'}  !font-semibold`}
                                                        />
                                                      </Box>
                                                      <Text
                                                        title={
                                                          sItem.description
                                                        }
                                                        kind='content'
                                                        classes=' !text-black'
                                                      />
                                                    </Box>
                                                  ),
                                                )}
                                              </Box>
                                            </Box>
                                            <Text
                                              title='*Sometimes the credit bureaus do not have information from a particular month on file.'
                                              kind='content'
                                              classes='text-gray-500'
                                            />
                                          </Box>
                                          <IconButton
                                            icon={ICONS.popupCloseIcon}
                                            classes='w-6 h-6 absolute top-4 right-4'
                                            onAction={() =>
                                              handleTooltipClose()
                                            }
                                          />
                                        </Box>
                                      </Box>
                                    }
                                    PopperProps={{
                                      disablePortal: true,
                                    }}
                                    open={open}
                                    className=' '
                                    placement='left-end'
                                    arrow
                                    componentsProps={{
                                      tooltip: {
                                        sx: {
                                          minWidth: 488,
                                          bottom: 200,
                                          bgcolor: COLORS.white,
                                          '& .MuiTooltip-arrow': {
                                            color: COLORS.white,
                                            top: '200px !important',
                                          },
                                        },
                                      },
                                    }}
                                  >
                                    <Box
                                      className='flex flex-row gap-1 cursor-pointer'
                                      onClick={handleTooltipOpen}
                                    >
                                      <Image
                                        source={ICONS.infoCircleTwoYearIcon}
                                        classes='w-4 h-4'
                                      />
                                      <Text
                                        title='Information'
                                        classes='!text-xs !text-white underline underline-offset-2'
                                      />
                                    </Box>
                                  </Tooltip>
                                </Box>

                                <TwoYearPaymentHistoryTable
                                  data={item.twoYearPaymentHistoryData}
                                />
                              </Box>
                            </Box>
                          </Box>
                        )}
                      </Box>
                    ))}
                  </Box>
                </Box>

                <Box id='Inquiries' className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text title='Inquiries' kind='caption' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px] md:!items-center  md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Below are the names of people and/or organizations who have obtained a copy of your Credit Report. 
                Inquiries such as these can remain on your credit file for up to two years.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex'>
                    <CreditReportInquiresTable data={inquiriesData} />
                  </Box>
                </Box>

                <Box className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2'>
                    <Text title='Public Information' kind='caption' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px]   md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Below is an overview of your public records and can include details of bankruptcy filings, 
                court records, tax liens and other monetary judgments. Public records typically remain on your Credit Report for 7 - 10 years.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex items-center justify-center !pb-10'>
                    <Text
                      title='None Reported'
                      kind='caption'
                      classes='!text-gray-500 hidden md:flex'
                    />
                  </Box>
                </Box>

                <Box id='Creditor Contacts' className='flex flex-col'>
                  <Box className='!bg-black !text-white rounded-2xl !p-6 !mb-2 h-[73px] flex items-center'>
                    <Text title='Creditor Contacts' kind='caption' reduce='0' />
                  </Box>
                  <Box className='flex flex-row gap-[10px] !px-[18px]   md:!px-6 md:!py-4 !py-[18px] !mb-4 '>
                    <Image
                      source={ICONS.inforCircleDisabled}
                      classes='w-6 h-6'
                    />
                    <Text
                      title='Information about how to contact people and/or organizations that appear on this credit report is listed below.'
                      kind='content'
                      classes='!text-gray-500'
                    />
                  </Box>
                  <Box className='flex'>
                    <CreditReportContactTable data={creditorData} />
                  </Box>
                </Box>
              </CardWithContainer>
              <Box
                id='excludeFromPdf'
                className='flex md:flex-row flex-col gap-4 justify-end'
              >
                <Box>
                  <CommonButton
                    title='Print this page'
                    kind='gray'
                    icon={ICONS.printIcon}
                    iconClasses='w-4 h-4 !mr-2'
                    classes='!px-4'
                    onAction={() => {
                      handlePrint(null, () => contentToPrint.current);
                    }}
                  />
                </Box>
                <Box>
                  <CommonButton
                    title='Download this report'
                    kind='gray'
                    icon={ICONS.downloadIcon}
                    iconClasses='w-4 h-4 !mr-2'
                    classes='!px-4'
                    onAction={downloadPDF}
                    loading={downloadingReport}
                    disabled={downloadingReport}
                  />
                </Box>
              </Box>
            </Box>
          </div>
        </Box>
      )}
    </CardWithContainer>
  );
});

export default connect(
  ({ report }) => ({
    report,
  }),
  {
    getReport: getReportThunk,
    getReportById: getReportByIdThunk,
    listReports: listReportsThunk,
  },
)(CreditReports);
