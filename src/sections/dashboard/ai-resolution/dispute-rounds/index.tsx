import { Box, Tab, Tabs } from '@mui/material';
import { format, parseISO } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import { CardWithContainer, CommonButton, Text } from '../../../../components';
import { getDisputesThunk } from '../../../../redux/dispute/thunk';
import { COLORS, ICONS } from '../../../../utils';
import DisputeRoundsTable from './dispute-rounds-table';
import ResponsiveDisputeRoundsTableInitial from './ResponsiveDisputeRoundsTableInitial';

const DISPUTE_STATUS = ['All', 'Created', 'Sent', 'Completed'];

function DisputeRounds({ dispute, getDisputes, onAction }: any) {
  const [tableData, setTableData] = useState<any>([]);
  const [value, setValue] = useState(0);

  useEffect(() => {
    getDisputes();
  }, []);

  useEffect(() => {
    if (dispute.data) {
      const disputeRounds: any[] = [];

      dispute.data.forEach((disputeItem: any) => {
        const bureauAccounts =
          disputeItem?.disputeReasons.reduce(
            (bureaus: any, { disputeAccounts = [] }: any) => {
              disputeAccounts.forEach((account: any) => {
                let selectedBureau = bureaus.find(
                  (bureau: any) => bureau.bureau_with_issue === account.bureau,
                );

                if (!selectedBureau) {
                  selectedBureau = {
                    name: account.bureau,
                    accounts: [],
                  };
                  bureaus.push(selectedBureau);
                }
                selectedBureau.accounts.push({
                  creditorId: account.creditorId,
                  number: account.number,
                  status: account.status,
                });
              });
              return bureaus;
            },
            [],
          ) || [];

        disputeItem.disputeRounds.forEach((round: any) => {
          disputeRounds.push({
            id: round.id,
            round: `Round${round.round}`,
            status: round.status,
            lettersSent: round.lettersSent,
            date: format(parseISO(round.createdAt), 'dd/MM/yyyy'),
            transUnion:
              bureauAccounts.find((bureau: any) => bureau.name === 'TransUnion')
                ?.accounts?.[0].status || 'None',
            experian:
              bureauAccounts.find((bureau: any) => bureau.name === 'Experian')
                ?.accounts?.[0].status || 'None',
            equifax:
              bureauAccounts.find((bureau: any) => bureau.name === 'Equifax')
                ?.accounts?.[0].status || 'None',
            options: [
              {
                option: 'Send to my email',
                status: true,
              },
              {
                option: 'Download',
                status: true,
              },
              {
                option: 'Preview',
                status: true,
              },
              {
                option: 'Not sent Yet',
                type: 'dark',
                status: true,
              },
            ],
          });
        });
      });

      setTableData(disputeRounds);
    }
  }, [dispute.data]);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <CardWithContainer classes='!gap-0'>
      <Box className='flex flex-row justify-between items-end mb-8'>
        <Text
          kind='subtitle-bold'
          title='Dispute Rounds'
          reduce='0'
          classes='!mt-[1px]'
        />
      </Box>
      <Box className='flex md:!flex-row !flex-col-reverse justify-between items-end mb-6 md:mb-8 md:h-[68px] !h-fit md:!gap-0 !gap-4 !mt-[1px]'>
        <Box className='h-full flex flex-col items-center md:items-start w-full flex-1'>
          <Box className='w-full md:w-max'>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label='basic tabs example'
              className='!shadow-[inset_0_-2px_0_#E5E5E5]'
              TabIndicatorProps={{ style: { background: COLORS.red500 } }}
              sx={{
                '.MuiTabs-flexContainer': {
                  justifyContent: 'space-between',
                },
                '.Mui-selected': {
                  color: `${COLORS.gray900} !important`,
                  fontWeight: '600 !important',
                },
              }}
            >
              <Tab
                label='All letters'
                className='!text-[#666666] !min-w-0  !normal-case  !font-normal !text-sm !py-6 !pl-0 !mr-0 md:!mr-8 !-tracking-[0.14px]'
              />
              <Tab
                label='Created'
                className='!text-[#666666] !min-w-0  !normal-case  !font-normal !text-sm !py-6 !mr-0 md:!mr-6 !-tracking-[0.14px]'
              />
              <Tab
                label='Sent'
                className='!text-[#666666] !min-w-0  !normal-case  !font-normal !text-sm !py-6 !px-2  !mr-0 md:!mr-4 !-tracking-[0.14px]'
              />
              <Tab
                label='Completed'
                className='!text-[#666666] !min-w-0  !normal-case  !font-normal !text-sm !py-6 !mr-0 !-tracking-[0.14px]'
              />
            </Tabs>
          </Box>
        </Box>
        <Box className='md:!w-[289px] w-full'>
          <CommonButton
            title='Create New Dispute'
            kind='dark'
            icon={ICONS.createDisputeIcon}
            iconClasses='w-[18px] h-[18px] mr-1.5'
            onAction={() => onAction()}
          />
        </Box>
      </Box>
      <Box className='!hidden md:!flex gap-6'>
        <Box className='flex flex-1 w-full'>
          <CardWithContainer bg='gray' classes='h-full w-full !p-2'>
            <DisputeRoundsTable
              data={
                value === 0
                  ? tableData
                  : tableData.filter(
                      (row: any) => row.status === DISPUTE_STATUS[value],
                    )
              }
            />
          </CardWithContainer>
        </Box>
      </Box>
      <Box className='flex w-full md:hidden'>
        <ResponsiveDisputeRoundsTableInitial
          tableData={
            value === 0
              ? tableData
              : tableData.filter(
                  (row: any) => row.status === DISPUTE_STATUS[value],
                )
          }
        />
      </Box>
    </CardWithContainer>
  );
}

export default connect(
  ({ dispute }) => ({
    dispute,
  }),
  {
    getDisputes: getDisputesThunk,
  },
)(DisputeRounds);
