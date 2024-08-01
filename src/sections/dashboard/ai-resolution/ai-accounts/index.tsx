/* eslint-disable no-nested-ternary */
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Typography,
} from '@mui/material';
import { pdf } from '@react-pdf/renderer';
import { format, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import numeral from 'numeral';
import React, { useEffect, useMemo, useState } from 'react';
import { connect, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AnyObject } from 'yup/lib/types';

import {
  CardWithContainer,
  CommonButton,
  CommonModal,
  Image,
  Text,
} from '../../../../components';
import CommonButtonSubText from '../../../../components/CommonButtonSubText';
import { toast } from '../../../../components/NotiStackProvider';
import SubText from '../../../../components/SubText';
import useAuth from '../../../../hooks/useAuth';
import useResponsive from '../../../../hooks/useResponsive';
import getAccountThunk from '../../../../redux/account/thunk';
import {
  createDisputeThunk,
  getDisputesThunk,
} from '../../../../redux/dispute/thunk';
import {
  createDisputeLetterThunk,
  sendDisputeLetterThunk,
} from '../../../../redux/dispute-letter/thunk';
import {
  createFileUploadUrlThunk,
  getFileUrlThunk,
} from '../../../../redux/files/thunk';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import {
  getBureausValue,
  groupAccounts,
  ICONS,
  IMAGES,
} from '../../../../utils';
import http from '../../../../utils/http';
import { Plan } from '../../../../utils/stripe';
import DisputeLetterPDF from '../DisputeLetterPDF/DisputeLetterPDF';
import AddDisputeReasonTable from './add-dispute-reason-table';
import AIDisputeResolutionTable from './ai-dispute-resolution-table';
import ResponsiveTableAddDisputeReason from './ai-responsive-table/responsiveTableAddDisputeReason';
import ResponsiveTableInitial from './ai-responsive-table/responsiveTableInitial';
import AiDisputeFilterSidebar from './AiDisputeFilterSidebar';
import AIDisputeReview from './AIDisputeReview';

function AIAccounts({
  isCreate,
  onAction,
  account,
  user,
  address,
  getAccount,
  createDispute,
  createDisputeLetter,
  createFileUploadUrl,
  getDisputes,
  sendDisputeLetter,
  getFileUrl,
}: any) {
  const isMobile = useResponsive('down', 'sm');
  const isMediumDown = useResponsive('down', 'md');
  const subscription = useSelector((state: any) => state.subscription.data);
  const { userData } = useAuth();

  const [createDisputeStatus, setCreateDisputeStatus] =
    useState<boolean>(false);
  const [selectedDisputeLetter, setDisputeLetter] = useState<AnyObject | null>(
    null,
  );
  const [plan] = useState<Plan>(subscription.planName);
  const [visible, setVisible] = useState<boolean>(false);
  const [downloadingLetter, setDownloadingLetter] = useState<boolean>(false);
  const [sendingLetter, setSendingLetter] = useState<boolean>(false);
  const [visibleSidebar, setVisibleSidebar] = useState<boolean>(false);
  const [iconChange, setIconChange] = useState<boolean>(false);
  const [appliedFilters, setAppliedFilters] = useState<string[]>([]);
  const [tableData, setTableData] = useState<any[]>([]);
  const [letterPdfKey, setLetterPdfKey] = useState<AnyObject>({
    key: '',
    pdfBlob: '',
  });
  const [selectedLetterDispute, setSelectedLetterDispute] = useState<
    AnyObject[]
  >([]);
  const [tableDataDuplicate, setTableDataDuplicate] = useState<any[]>([]);
  const [disputes, setDisputes] = useState<any[]>([]);
  const [selectedData, setSelectedData] = useState<any[]>([]);
  const [selectedBureau, setSelectedBureau] = useState(0);
  const [aiDisputeResolutionStep, setAiDisputeResolutionStep] =
    useState<number>(-1);
  const [isLoading, setLoading] = useState(false);
  const [disputeRoundId, setDisputeRoundId] = useState<number | undefined>();
  const [, setDisputeId] = useState<number | undefined>();
  const [bureauInfo, setBureauInfo] = useState<string[][]>([]);

  let data: any[] = [];
  console.log({ account });
  useEffect(() => {
    if (plan === Plan.FTC_THEFT) {
      setBureauInfo([
        ['Fraud Victim Assistance Dept.', 'P.O. Box 2000', 'Chester, PA 19016'],
        ['Experian', 'P.O. Box 9554', 'Allen, TX 75013'],
        [
          'Equifax Information Services LLC',
          'Attn: Fraud Department',
          'P.O. Box 740256',
          'Atlanta, GA 30374-0256',
        ],
      ]);
    } else {
      setBureauInfo([
        [
          'TransUnion LLC Consumer Dispute Center',
          'P.O. Box 2000',
          'Chester, PA 19016',
        ],
        ['Experian', 'P.O. Box 4500', 'Allen, TX 75013'],
        [
          'Equifax Information Services LLC',
          'P.O. Box 740256',
          'Atlanta, GA 30348',
        ],
      ]);
    }
  }, [plan]);

  useEffect(() => {
    getAccount();
  }, []);

  const fetchDisputes = async () => {
    const accountDisputes = await getDisputes();

    if (accountDisputes.error) {
      toast.error('Failed to fetch disputes');
    } else if (
      accountDisputes &&
      accountDisputes.payload &&
      accountDisputes.payload.length
    ) {
      setDisputes(accountDisputes.payload);
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, []);

  const processedData = useMemo(() => {
    if ((account.data && tableData.length === 0) || disputes.length) {
      data = groupAccounts(account?.data || [])
        .sort((account1, account2) => {
          return `${account2[0].dateOpened}`.localeCompare(
            account1[0].dateOpened,
          );
        })
        .map((accounts, index) => {
          const status: any = {
            transUnion: 'None',
            experian: 'None',
            equifax: 'None',
          };
          const disableBureauDispute: any = {
            transUnion: true,
            experian: true,
            equifax: true,
          };
          let disputeStatus: string = '';

          if (disputes.length) {
            disputes.forEach((dispute: any) => {
              if (dispute.disputeReasons.length) {
                const disputeAccounts: any[] =
                  dispute.disputeReasons[0].disputeAccounts.filter(
                    (acc: any) => acc.creditorId === accounts[0].creditorId,
                  );

                if (disputeAccounts && disputeAccounts.length) {
                  disputeStatus = dispute.disputeRounds[0].status;
                }
              }
            });
          }

          accounts.forEach((acc: any) => {
            const bureau = acc.bureau.toLowerCase();

            disableBureauDispute[
              bureau.includes('trans') ? 'transUnion' : bureau
            ] = false;
            status[bureau.includes('trans') ? 'transUnion' : bureau] =
              acc.remarks;
          });

          return {
            id: index,
            type: accounts[0].typeDetail || 'Unknown',
            spensor: accounts[0].creditor,
            creditorId: accounts[0].creditorId,
            enabled: false,
            selected: {
              transUnion: false,
              experian: false,
              equifax: false,
            },
            disputeStatus,
            status,
            disableBureauDispute,
            icon: ((type) => {
              if (type.includes('loan')) return ICONS.autoLoanICon;
              if (type.includes('card')) return ICONS.creditCardIcon;
              return ICONS.bankIcon;
            })((accounts[0].typeDetail || '').toLocaleLowerCase()),
            reason: {},
            details: [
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
            ].map((_data) => ({
              option: _data.title,
              data: getBureausValue(accounts, _data.data),
            })),
          };
        });
    }

    return data;
  }, [account.data, disputes]);

  useEffect(() => {
    if (processedData.length > 0) {
      setTableData(processedData);
      setTableDataDuplicate(processedData);
    }
  }, [processedData]);

  const nagivate = useNavigate();

  const handleInitialNext = () => {
    setCreateDisputeStatus(true);
    setAiDisputeResolutionStep(0);
    setVisibleSidebar(false);
    setIconChange(false);
  };

  useEffect(() => {
    if (isCreate) {
      handleInitialNext();
      onAction();
    }
  }, [isCreate]);

  const handleSelectItemsNext = () => {
    setAiDisputeResolutionStep(1);
    setIconChange(false);
    setVisibleSidebar(false);
  };

  const uploadPdfFile = async () => {
    let disputeAttachmentUrls = [];

    if (selectedLetterDispute && selectedLetterDispute.length) {
      const urlKeys = selectedLetterDispute
        .map((dispute) => dispute.filesAttached.map((url: string) => url))
        .flat();

      if (urlKeys.length) {
        disputeAttachmentUrls = await Promise.all(
          urlKeys.map((key) => getFileUrl({ key })),
        );
      }
    }

    const pdfBlob = await pdf(
      <DisputeLetterPDF
        selectedDisputeLetter={selectedDisputeLetter!}
        user={user}
        address={address}
        mailingAddress={bureauInfo[selectedBureau]}
        disputeImages={disputeAttachmentUrls}
      />,
    ).toBlob();

    const timestamp = Date.now().toString().slice(-4);
    const filename = `dispute-letter-${timestamp}.pdf`;

    // Create a File object from the blob
    const pdfFile = new File([pdfBlob], filename, {
      type: 'application/pdf',
    });

    // Get the upload URL
    const response = await createFileUploadUrl({
      key: 'dispute-letter',
      type: pdfFile.type,
    });

    await http.axios.put(response.payload.url, pdfFile, {
      headers: {
        'Content-Type': pdfFile.type,
      },
    });

    return { key: response.payload.key, pdfBlob };
  };

  const handleAddDisputeReasonNext = async () => {
    setLoading(true);
    const disputesData = selectedData.map((item) => {
      return {
        ...item.reason,
        accounts: Object.entries(item.selected)
          .filter(([_, value]) => value)
          .map(([bureau]) => ({
            creditorId: item.creditorId,
            number: item.details.find(
              (detail: any) => detail.option === 'Account#',
            )?.data?.[bureau],
            bureau: ((name) => {
              return name.charAt(0).toUpperCase() + name.slice(1);
            })(bureau),
          })),
      };
    });

    const disputeCreated = await createDispute(disputesData);

    if (disputeCreated.error) {
      toast.error('Failed to create dispute');
    } else {
      const disputeLetterCreated = await createDisputeLetter({
        disputeRoundId: disputeCreated.payload.disputeRounds[0]?.id,
      });

      if (disputeLetterCreated.error) {
        toast.error('Failed to create dispute letter');
      } else {
        setSelectedLetterDispute(disputesData);
        setDisputeRoundId(disputeCreated.payload.disputeRounds[0]?.id);
        setDisputeId(disputeCreated.payload.id);
        setAiDisputeResolutionStep(2);
      }
    }

    setLoading(false);
  };

  const handleConfirmatioNext = async () => {
    setSendingLetter(true);
    if (selectedDisputeLetter) {
      let payload = {};

      if (letterPdfKey.key !== '') {
        payload = {
          status: 'Sent',
          lettersSent: [
            {
              disputeLetterFile: letterPdfKey.key,
              disputeLetterId: selectedDisputeLetter.disputeLetterId,
            },
          ],
        };
      } else {
        const { key, pdfBlob } = await uploadPdfFile();
        payload = {
          status: 'Sent',
          lettersSent: [
            {
              disputeLetterFile: key,
              disputeLetterId: selectedDisputeLetter.disputeLetterId,
            },
          ],
        };
        setLetterPdfKey({ key, pdfBlob });
      }

      const sendLetter = await sendDisputeLetter({
        disputeRoundId,
        payload,
      });

      if (sendLetter.error) {
        toast.error('Failed to send dispute letter');
      } else {
        setAiDisputeResolutionStep(3);
      }
    }
    setSendingLetter(false);
  };

  useEffect(() => {
    const filteredData = tableData
      .filter(
        (item) =>
          item.enable &&
          Object.values(item.selected).filter((_item) => _item).length,
      )
      .map((item) => ({
        ...item,
        reason:
          selectedData.find((_item) => _item.id === item.id)?.reason || {},
      }));
    setSelectedData(filteredData);
  }, [tableData]);

  useEffect(() => {
    const updatedTable = tableDataDuplicate.filter((row) => {
      if (appliedFilters.length === 0 || appliedFilters.includes('All'))
        return true;

      // Get all status values for the current item
      const statusValues = Object.values(row.status);
      return appliedFilters.some(
        (filter: string) =>
          statusValues.includes(filter) ||
          appliedFilters.includes(row.disputeStatus),
      );
    });

    setTableData(updatedTable);
  }, [appliedFilters]);

  const handleUpdateTableRowData = (index: number, rowItem: object) => {
    const tableCopy = [...tableData];
    tableCopy[index] = rowItem;
    setTableData(tableCopy);
    setTableDataDuplicate(tableCopy);
  };

  const handleChangeTableData = (
    index: number,
    checked: boolean,
    field: string = '',
  ) => {
    const tableDataCopy = [...tableData];

    if (index >= 0) {
      const itemRow = tableDataCopy[index];

      if (field) {
        tableDataCopy[index] = {
          ...itemRow,
          selected: {
            ...itemRow.selected,
            [field]: checked,
          },
        };
      } else {
        tableDataCopy[index] = {
          ...itemRow,
          enable: checked,
        };
      }
    }

    setTableData(tableDataCopy);
    setTableDataDuplicate(tableDataCopy);
  };

  const handleChangeDisputeReasonTableData = (id: number, reason: any) => {
    setSelectedData((prevTableData) =>
      prevTableData.map((item) => {
        if (item.id === id) {
          return { ...item, reason };
        }
        return item;
      }),
    );
  };

  const hanldleFilters = () => {
    setIconChange(!iconChange);
    if (isMobile) {
      setVisible(true);
    } else {
      setVisible(false);
      setVisibleSidebar((v) => !v);
    }
  };

  const accountStatusFilterHandler = (e: any, accountStatus: any) => {
    const { checked, value } = e.target;

    if (value === 'AllAccounts') {
      if (checked) {
        // Select All Filters
        setAppliedFilters(accountStatus.map((status: any) => status.value));
      } else {
        // If "All" is unchecked, clear all filters
        setAppliedFilters([]);
      }
    } else {
      setAppliedFilters((prevFilters) => {
        if (checked) {
          return [...prevFilters, value];
        }
        return prevFilters.filter((filter) => filter !== value);
      });
    }
  };

  const disputeStatusFilterHandler = (e: any, disputeStatus: any) => {
    const { checked, value } = e.target;

    if (value === 'AllDisputes') {
      if (checked) {
        // Select All Filters
        setAppliedFilters(disputeStatus.map((status: any) => status.value));
      } else {
        // If "All" is unchecked, clear all filters
        setAppliedFilters([]);
      }
    } else {
      setAppliedFilters((prevFilters) => {
        if (checked) {
          return [...prevFilters, value];
        }
        return prevFilters.filter((filter) => filter !== value);
      });
    }
  };

  const downloadPDF = async () => {
    setDownloadingLetter(true);
    if (selectedDisputeLetter) {
      let { pdfBlob } = letterPdfKey;

      if (letterPdfKey.key === '') {
        const response = await uploadPdfFile();
        pdfBlob = response.pdfBlob;

        setLetterPdfKey({ key: response.key, pdfBlob });
      }

      const url = URL.createObjectURL(pdfBlob);
      window.open(url);
    }
    setDownloadingLetter(false);
  };

  const handleClose = () => {
    setVisible(false);
  };

  const accountStatus = [
    { id: 1, title: 'All', value: 'all' },
    { id: 2, title: 'Positive', value: 'positive' },
    { id: 3, title: 'Negative', value: 'negative' },
    { id: 4, title: 'Deleted', value: 'deleted' },
    { id: 5, title: 'Resolved', value: 'resovled' },
  ];

  const disputeStatus = [
    { id: 1, title: 'All', value: 'all' },
    { id: 2, title: 'Suggested', value: 'suggested' },
    { id: 3, title: 'Created', value: 'created' },
    { id: 4, title: 'Sent', value: 'sent' },
    { id: 5, title: 'Completed', value: 'completed' },
  ];

  const aiDisputeResolutionSteps = [
    {
      title: 'Select Items',
      description:
        'Select the items that you want to include in your dispute letter',
    },
    {
      title: 'Add Dispute Reason',
      description: 'Add a dispute reason for each selected item.',
      icon: ICONS.stepStatus2,
    },
    {
      title: 'Confirmation',
      description:
        'Review the final version of the dispute before submitting. You can make additional changes to the required sections.',

      icon: ICONS.stepStatus3,
    },
  ];

  return (
    <CardWithContainer classes='!gap-0'>
      {aiDisputeResolutionStep === -1 && (
        <>
          <Box className='flex flex-row justify-between items-end md:mb-8 mb-6'>
            <Text
              kind='subtitle-bold'
              title='Accounts'
              reduce='0'
              classes='!leading-[140%]'
            />
          </Box>
          <Box className='flex flex-col-reverse md:flex-row justify-between items-end mb-4 gap-4'>
            <Box className='md:w-[202px] w-full'>
              <CommonButton
                title='Filters'
                kind='gray'
                icon={iconChange ? ICONS.arrowLeft : ICONS.filterHide}
                iconClasses='w-4 h-4 mr-2'
                onAction={() => hanldleFilters()}
              />
            </Box>
            <Box className='md:w-[289px] w-full'>
              <CommonButton
                title='Create Dispute'
                kind='dark'
                icon={ICONS.createDisputeIcon}
                iconClasses='w-4 h-4 mr-2'
                onAction={() => handleInitialNext()}
              />
            </Box>
          </Box>
          <Box className='!hidden md:!flex flex-row justify-end relative min-h-96'>
            <motion.div
              animate={{
                opacity: visibleSidebar ? [0, 1] : [1, 0],
              }}
              transition={{
                duration: 1,
                ease: visibleSidebar ? 'easeIn' : 'easeOut',
                times: [0, 1],
              }}
            >
              <Box className='w-[207px] !hidden md:!flex absolute left-0'>
                <AiDisputeFilterSidebar
                  accountStatusFilterHandler={accountStatusFilterHandler}
                  disputeStatusFilterHandler={disputeStatusFilterHandler}
                  appliedFilters={appliedFilters}
                />
              </Box>
            </motion.div>
            <Box
              className='flex w-full md:w-auto duration-500'
              sx={{ width: visibleSidebar ? 'calc(100% - 231px)' : '100%' }}
            >
              <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
                <AIDisputeResolutionTable data={tableData} />
              </CardWithContainer>
            </Box>
          </Box>
          <Box className='flex w-full md:hidden'>
            <ResponsiveTableInitial tableData={tableData} />
          </Box>
        </>
      )}

      {aiDisputeResolutionStep >= 0 && (
        <Box className='bg-gray-50 md:p-8 p-4 flex flex-col md:gap-6 gap-[16px] rounded-3xl md:mb-8 mb-[56px]'>
          <Box className='flex md:pr-[86px]'>
            <Box className='w-full flex flex-row justify-between relative md:h-20 h-10'>
              {aiDisputeResolutionSteps.map((item: any, index, arr) => (
                <>
                  <Box className='flex gap-4 flex-col '>
                    <Image
                      source={
                        aiDisputeResolutionStep === index
                          ? ICONS.stepStatusProgress
                          : aiDisputeResolutionStep > index
                            ? ICONS.stepStatusSuccess
                            : aiDisputeResolutionSteps[index].icon
                      }
                      classes='!min-w-10 min-h-10'
                    />
                    <Text
                      title={item.title}
                      kind='comment'
                      classes={
                        index === aiDisputeResolutionStep
                          ? 'text-gray-500 md:!font-semibold md:block hidden absolute top-14'
                          : index < aiDisputeResolutionStep
                            ? 'text-gray-500 md:block hidden absolute top-14'
                            : '!text-[#A8A7A7] hidden md:block absolute top-14'
                      }
                    />
                  </Box>
                  {index < arr.length - 1 &&
                    index < aiDisputeResolutionStep && (
                      <Box className='flex w-[258px] h-[0px]  border-b border-green-500 mt-[19.6px] mx-4' />
                    )}
                  {index < arr.length - 1 &&
                    index >= aiDisputeResolutionStep && (
                      <Box className='flex w-[258px] h-[0px] border-b border-dashed mt-[19.6px] mx-4' />
                    )}
                </>
              ))}
            </Box>
          </Box>
          <Box
            className={
              aiDisputeResolutionStep === 0
                ? 'md:hidden flex'
                : aiDisputeResolutionStep ===
                    aiDisputeResolutionSteps.length - 1
                  ? 'md:hidden flex justify-end md:mr-[34px]'
                  : 'md:hidden flex justify-center items-center text-center'
            }
          >
            {aiDisputeResolutionStep < aiDisputeResolutionSteps.length - 1 && (
              <Text
                title={aiDisputeResolutionSteps[aiDisputeResolutionStep].title}
                kind='content'
                classes='!text-gray-500  '
              />
            )}
          </Box>
          {aiDisputeResolutionStep < aiDisputeResolutionSteps.length - 1 && (
            <>
              <Divider />
              <Box className='flex md:items-center md:justify-center md:text-center'>
                <Text
                  title={
                    aiDisputeResolutionSteps[aiDisputeResolutionStep]
                      .description
                  }
                  classes='!text-gray-900'
                />
              </Box>
            </>
          )}
        </Box>
      )}

      {aiDisputeResolutionStep === 0 && (
        <>
          <Box className='flex flex-row justify-between items-end mb-8'>
            <Text kind='subtitle-bold' title='Accounts' classes='' />
          </Box>
          <Box className='flex flex-col-reverse md:flex-row justify-between items-end mb-4 gap-6 md:gap-0'>
            <Box className='md:w-[202px] w-full '>
              <CommonButton
                title='Filters'
                kind='gray'
                icon={iconChange ? ICONS.arrowLeft : ICONS.filterHide}
                iconClasses='w-4 h-4 mr-2'
                onAction={() => hanldleFilters()}
              />
            </Box>
            <Box className='flex gap-6 justify-between md:justify-normal w-full md:w-fit'>
              <Button
                className='hover:text-red-500 !text-black !underline '
                onClick={() => setAiDisputeResolutionStep(-1)}
              >
                Back
              </Button>
              {selectedData.length > 0 ? (
                <Box>
                  <CommonButtonSubText
                    subText={`(${selectedData.length} items selected)`}
                    title='Next'
                    subTextClasses='!text-[#F4C6CF]'
                    kind='red'
                    classes='!px-8 !font-normal'
                    onAction={() => handleSelectItemsNext()}
                  />
                </Box>
              ) : (
                <Box>
                  <CommonButton
                    title='Next'
                    kind='gray200'
                    disabled
                    classes='!px-8 '
                    onAction={() => {}}
                  />
                </Box>
              )}
            </Box>
          </Box>
          {!isMediumDown && (
            <Box className='!hidden md:!flex flex-row justify-end relative'>
              <motion.div
                animate={{
                  opacity: visibleSidebar ? [0, 1] : [1, 0],
                }}
                transition={{
                  duration: 1,
                  ease: visibleSidebar ? 'easeIn' : 'easeOut',
                  times: [0, 1],
                }}
              >
                <Box className='w-[207px] !hidden md:!flex absolute left-0'>
                  <AiDisputeFilterSidebar
                    accountStatusFilterHandler={accountStatusFilterHandler}
                    disputeStatusFilterHandler={disputeStatusFilterHandler}
                    appliedFilters={appliedFilters}
                  />
                </Box>
              </motion.div>
              <Box
                className='flex w-full md:w-auto duration-500'
                sx={{ width: visibleSidebar ? 'calc(100% - 231px)' : '100%' }}
              >
                <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
                  <AIDisputeResolutionTable
                    data={tableData}
                    createDisputeStatus={createDisputeStatus}
                    onChangeTableData={handleChangeTableData}
                    handleUpdateTableRowData={handleUpdateTableRowData}
                  />
                </CardWithContainer>
              </Box>
            </Box>
          )}
          {isMediumDown && (
            <Box className='w-full md:hidden'>
              <ResponsiveTableInitial
                tableData={tableData}
                createDisputeStatus={createDisputeStatus}
                onChangeRowData={handleChangeTableData}
              />
            </Box>
          )}
        </>
      )}

      {aiDisputeResolutionStep === 1 && (
        <>
          <Box className='flex flex-col md:flex-row justify-between md:items-center mb-4 gap-6 md:gap-0'>
            <Box className=''>
              <Text kind='subtitle-bold' title='Accounts' />
            </Box>

            <Box className='flex gap-8 justify-between md:justify-normal'>
              {!isLoading && (
                <Button
                  className='hover:text-red-500 !text-black !underline'
                  onClick={() => setAiDisputeResolutionStep(0)}
                >
                  Back
                </Button>
              )}
              <Box>
                <CommonButton
                  title={`(${selectedData.filter((item) => item.reason.title).length}/${selectedData.length}) Dispute Reason`}
                  kind={`${selectedData.filter((item) => item.reason.title).length === selectedData.length ? 'red' : 'gray200'}`}
                  disabled={
                    selectedData.filter((item) => item.reason.title).length !==
                    selectedData.length
                  }
                  classes='!text-gray-500 !bg-gray-200 !px-8 '
                  onAction={() =>
                    selectedData.filter((item) => item.reason.title).length ===
                      selectedData.length && handleAddDisputeReasonNext()
                  }
                  loading={!!isLoading}
                />
              </Box>
            </Box>
            <Box className='md:hidden w-full '>
              <CommonButton
                title='Filters'
                kind='gray'
                icon={ICONS.arrowLeft}
                iconClasses='w-4 h-4 mr-2'
                onAction={() => hanldleFilters()}
              />
            </Box>
          </Box>
          <Box className='!hidden md:!flex gap-6'>
            <Box className='flex flex-1 w-full'>
              <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
                <AddDisputeReasonTable
                  onChangeDisputeReasonTableData={
                    handleChangeDisputeReasonTableData
                  }
                  onDeleteDisputeReasonTableData={handleChangeTableData}
                  data={selectedData}
                />
              </CardWithContainer>
            </Box>
          </Box>
          <Box className='w-full  md:hidden'>
            <ResponsiveTableAddDisputeReason
              onChangeDisputeReasonTableData={
                handleChangeDisputeReasonTableData
              }
              onDeleteDisputeReasonTableData={handleChangeTableData}
              data={selectedData}
            />
          </Box>
        </>
      )}

      {aiDisputeResolutionStep === 2 && (
        <>
          <Box className='flex md:flex-row justify-between md:items-center items-start mb-4 flex-col gap-6 md:gap-0'>
            <Box className=''>
              <Text kind='subtitle-bold' title='Dispute Review' />
            </Box>

            <Box className='flex gap-8 md:!w-fit w-full justify-between md:!justify-normal'>
              <Button
                className='hover:text-red-500 !text-black !underline'
                onClick={() => setAiDisputeResolutionStep(1)}
              >
                Back
              </Button>
              <Box className='hidden md:block'>
                <CommonButton
                  kind='gray'
                  icon={ICONS.eye}
                  iconClasses='w-4 h-[9.33px] mr-[10px]'
                  classes='!px-4 !py-[14px]'
                  title='Preview'
                  onAction={() => {}}
                />
              </Box>
              <Box>
                <CommonButton
                  title='Download this Letter'
                  kind='gray'
                  icon={ICONS.downloadIcon}
                  iconClasses='w-4 h-4 !mr-2'
                  classes='!px-4'
                  onAction={downloadPDF}
                  disabled={selectedDisputeLetter === null || downloadingLetter}
                  loading={downloadingLetter}
                />
              </Box>
              <Box>
                <CommonButton
                  title='Send Letters'
                  kind='red'
                  classes='!px-[63px] py-[14px]'
                  onAction={() => handleConfirmatioNext()}
                  loading={sendingLetter}
                  disabled={sendingLetter || selectedDisputeLetter === null}
                />
              </Box>
            </Box>

            <Box className='md:hidden w-full md:w-fit'>
              <CommonButton
                kind='gray'
                icon={ICONS.eye}
                iconClasses='w-4 h-[9.33px] mr-[10px]'
                classes='!px-4 !py-[14px]'
                title='Preview'
                onAction={() => {}}
              />
            </Box>
          </Box>

          <AIDisputeReview
            disputeRoundId={disputeRoundId}
            setDisputeLetter={setDisputeLetter}
            selectedDisputeLetter={selectedDisputeLetter}
            setSelectedBureau={setSelectedBureau}
            selectedBureau={selectedBureau}
            setLetterPdfKey={setLetterPdfKey}
          />
        </>
      )}

      {aiDisputeResolutionStep === 3 && (
        <Box className='bg-gray-50 md:!p-8 !py-[56px] px-8 flex flex-col gap-6 rounded-3xl mb-8'>
          <CardWithContainer
            bg='gray'
            classes='h-full w-full md:!p-8 gap-10 !p-0'
          >
            <Box className='flex flex-col justify-center items-center'>
              <Box className='flex flex-row gap-1.5  mb-[22px]'>
                <Text
                  title={`Great Job, ${userData?.firstName}`}
                  classes='md:!text-[32px] !font-semibold !text-2xl'
                />
                <Image
                  source={IMAGES.handIcon}
                  classes='md:w-[32px] md:h-[32px] w-6 h-6'
                />
              </Box>
              <Box className='flex flex-wrap gap-1 mb-10 !justify-center md:!justify-start'>
                <Typography className=' md:!text-lg break-all !text-lg text-center md:!text-inherit !flex !justify-center'>
                  Your dispute letter has been emailed to
                  <SubText
                    title={userData?.email}
                    kind='caption'
                    classes='!inline !font-semibold text-green-500 !hidden md:!block'
                  />
                </Typography>
                <SubText
                  title={userData?.email}
                  kind='caption'
                  classes='!inline !font-semibold text-green-500 md:!hidden'
                />
              </Box>
              <Box className='w-full md:w-fit'>
                <CommonButton
                  title='Go to Dashboard'
                  kind='red'
                  classes='!px-[46px] !py-[14px] '
                  onAction={() => nagivate(PATH_DASHBOARD.root)}
                />
              </Box>
            </Box>
          </CardWithContainer>
        </Box>
      )}

      <CommonModal
        visible={visible}
        title='Filters'
        onClose={handleClose}
        className='md:w-[887px]  md:!px-8 !w-[343px]  h-auto !px-4'
      >
        <Box className='flex flex-col w-full !mt-8'>
          <Box className='flex flex-row w-full !mb-8'>
            <Box className='w-1/2'>
              <Text
                title='Account Status'
                kind='content'
                classes='!font-semibold'
              />
              <Box className='flex mt-4'>
                <FormGroup className='gap-4'>
                  {accountStatus.map((item) => (
                    <FormControlLabel
                      key={item.id}
                      value={item.value}
                      className='!mx-0 gap-2'
                      label={
                        <Text
                          classes='text-gray-500 !text-[12px]'
                          title={item.title}
                        />
                      }
                      control={
                        <Checkbox
                          className='!p-0'
                          icon={
                            <Image
                              source={ICONS.unCheckBox}
                              classes='!w-6 !h-6'
                            />
                          }
                          checkedIcon={
                            <Image
                              source={ICONS.checkBox}
                              classes='!w-6 !h-6'
                            />
                          }
                        />
                      }
                    />
                  ))}
                </FormGroup>
              </Box>
            </Box>

            <Box className='w-1/2'>
              <Text
                title='Dispute Status'
                kind='content'
                classes='!font-semibold'
              />
              <Box className='flex mt-4'>
                <FormGroup className='gap-4'>
                  {disputeStatus.map((item) => (
                    <FormControlLabel
                      key={item.id}
                      value={item.value}
                      className='!mx-0 gap-2'
                      label={
                        <Text
                          classes='text-gray-500 !text-[12px]'
                          title={item.title}
                        />
                      }
                      control={
                        <Checkbox
                          className='!p-0'
                          icon={
                            <Image
                              source={ICONS.unCheckBox}
                              classes='!w-6 !h-6'
                            />
                          }
                          checkedIcon={
                            <Image
                              source={ICONS.checkBox}
                              classes='!w-6 !h-6'
                            />
                          }
                        />
                      }
                    />
                  ))}
                </FormGroup>
              </Box>
            </Box>
          </Box>

          <Box className='flex flex-row gap-2'>
            <CommonButton
              title='Filters'
              kind='gray'
              onAction={() => setVisible(false)}
            />
            <CommonButton
              title='Create Dispute'
              kind='dark'
              onAction={() => setVisible(false)}
            />
          </Box>
        </Box>
      </CommonModal>
    </CardWithContainer>
  );
}

export default connect(
  ({ account, user, address }) => ({
    account,
    user,
    address,
  }),
  {
    getAccount: getAccountThunk,
    getDisputes: getDisputesThunk,
    createDispute: createDisputeThunk,
    createDisputeLetter: createDisputeLetterThunk,
    createFileUploadUrl: createFileUploadUrlThunk,
    sendDisputeLetter: sendDisputeLetterThunk,
    getFileUrl: getFileUrlThunk,
  },
)(AIAccounts);
