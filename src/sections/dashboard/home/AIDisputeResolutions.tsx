import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useMemo } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
  CardWithContainer,
  CommonButton,
  IconButton,
  ResolutionTable,
  SimpleDonut,
  Text,
} from '../../../components';
import getAccountThunk from '../../../redux/account/thunk';
import { getDisputesThunk } from '../../../redux/dispute/thunk';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { Account, AIDisputeTable, AnyObject, Dispute } from '../../../types';
import { ICONS } from '../../../utils';
import { TableData } from '../../../utils/data';

const AIDisputeResolutionsPropTypes = {
  visible: PropTypes.bool.isRequired,
  account: PropTypes.object,
  dispute: PropTypes.object,
  getAccount: PropTypes.func.isRequired,
  getDisputes: PropTypes.func.isRequired,
};

type StatusColorMapping = {
  [status: string]: string;
};

const statusColors: StatusColorMapping = {
  Unspecified: '#60CAE4',
  Positive: '#82C441',
  Deleted: '#DC425F',
  Resolved: '#82C441',
  Updated: '#82C441',
  'In Dispute': '#FF802D',
  Verified: '#DC425F',
  Negative: '#DC425F',
  'Bureau Letters': '#AFADAB',
};

type Props = InferProps<typeof AIDisputeResolutionsPropTypes> | AnyObject;

function AIDisputeResolutions({
  visible,
  account,
  dispute,
  getAccount,
  getDisputes,
}: Props) {
  const navigate = useNavigate();

  const handleAIResolution = () => {
    navigate(PATH_DASHBOARD.general.aiResolution);
  };

  useEffect(() => {
    getAccount();
    getDisputes();
  }, []);

  const getAIAccounts = (accounts: Account[]): AIDisputeTable[] => {
    const statusMap = accounts.reduce(
      (
        acc: { [status: string]: Omit<AIDisputeTable, 'id'> },
        { remarks, bureau },
      ) => {
        const statusKey = remarks.toLowerCase();
        if (statusKey === 'none') {
          return acc;
        }
        const bureauKey = bureau.toLowerCase();
        if (!acc[statusKey]) {
          acc[statusKey] = {
            status: remarks,
            color: statusColors[remarks] || '#000000',
            transUnion: 0,
            experian: 0,
            equifax: 0,
          };
        }

        if (bureauKey === 'transunion') {
          acc[statusKey].transUnion++;
        } else if (bureauKey === 'experian') {
          acc[statusKey].experian++;
        } else if (bureauKey === 'equifax') {
          acc[statusKey].equifax++;
        }

        return acc;
      },
      {} as { [status: string]: Omit<AIDisputeTable, 'id'> },
    );
    return Object.entries(statusMap).map(([_, value], index) => ({
      id: index,
      ...value,
    }));
  };

  const getAIDisputes = (
    disputes: Dispute[],
    initialNextId: number,
  ): AIDisputeTable[] => {
    let currentId = initialNextId;
    const result = disputes.reduce(
      (
        acc: { [key: string]: AIDisputeTable },
        { disputeRounds, disputeReasons },
      ) => {
        if (
          disputeReasons.length > 0 &&
          disputeReasons[0].disputeAccounts.length > 0
        ) {
          const bureauLettersStatus = 'Bureau Letters';
          const inDisputeStatus =
            disputeRounds[0].status === 'Created'
              ? 'In Dispute'
              : bureauLettersStatus;

          const bureau =
            disputeReasons[0].disputeAccounts[0].bureau.toLowerCase() as
              | 'transunion'
              | 'experian'
              | 'equifax';
          if (!acc[bureauLettersStatus]) {
            acc[bureauLettersStatus] = {
              id: currentId++,
              status: bureauLettersStatus,
              color: statusColors[bureauLettersStatus] || '#000000',
              transUnion: 0,
              experian: 0,
              equifax: 0,
            };
          }
          if (bureau === 'transunion') {
            acc[bureauLettersStatus].transUnion++;
          } else if (bureau === 'experian') {
            acc[bureauLettersStatus].experian++;
          } else if (bureau === 'equifax') {
            acc[bureauLettersStatus].equifax++;
          }

          if (inDisputeStatus !== bureauLettersStatus) {
            if (!acc[inDisputeStatus]) {
              acc[inDisputeStatus] = {
                id: currentId++,
                status: inDisputeStatus,
                color: statusColors[inDisputeStatus] || '#000000',
                transUnion: 0,
                experian: 0,
                equifax: 0,
              };
            }
            if (bureau === 'transunion') {
              acc[inDisputeStatus].transUnion++;
            } else if (bureau === 'experian') {
              acc[inDisputeStatus].experian++;
            } else if (bureau === 'equifax') {
              acc[inDisputeStatus].equifax++;
            }
          }
        }
        return acc;
      },
      {},
    );
    return Object.values(result);
  };

  const tableAccounts = useMemo<AIDisputeTable[]>(() => {
    const hasAccountData = Boolean(account.data);
    const hasDisputeData = Boolean(dispute.data);

    if (hasAccountData && hasDisputeData) {
      const accounts = getAIAccounts(account.data);
      const disputes = getAIDisputes(dispute.data, accounts.length);
      const combinedData = [...accounts, ...disputes];
      const existingStatuses = new Set(combinedData.map((item) => item.status));

      const additionalItems = TableData.filter(
        (item) => !existingStatuses.has(item.status),
      ).map((item, index) => ({
        ...item,
        id: combinedData.length + index,
        transUnion: 0,
        experian: 0,
        equifax: 0,
      }));

      return [...combinedData, ...additionalItems];
    }

    return [];
  }, [account.data, dispute.data]);

  return (
    <CardWithContainer classes='gap-6' aos>
      <Box className='flex flex-row justify-between items-end'>
        <Text
          kind='subtitle'
          title='AI Dispute Resolutions'
          reduce='0'
          classes='pb-[1px] !text-2xl hidden md:block'
        />
        <Text
          title='AI Dispute Resolutions'
          reduce='2xl'
          classes='pb-[1px] !text-2xl !font-bold block md:hidden'
        />
        <IconButton
          icon={ICONS.eye}
          title='View Details'
          classes='hidden md:flex gap-2.5 bg-gray-50 hover:bg-gray-100 pr-4 pl-[18px] h-12 !text-gray-90070'
          reduce='xs'
          onAction={() => handleAIResolution()}
        />
      </Box>
      <Box className='flex flex-col lg:flex-row gap-6'>
        <Box className='flex !flex-col justify-between mx-auto min-w-[300px] w-full md:w-[300px]'>
          <CardWithContainer bg='gray' classes='mb-6 !px-4 py-[18px]'>
            {visible && (
              <Box className='pt-1'>
                <SimpleDonut
                  series={tableAccounts.map(
                    (data) => data.equifax + data.experian + data.transUnion,
                  )}
                  colors={tableAccounts.map((data) => data.color)}
                  labels={tableAccounts.map((data) => data.status)}
                />
              </Box>
            )}
          </CardWithContainer>
          <Box className='flex flex-col gap-4'>
            <CommonButton
              title='Learn more'
              onAction={() =>
                window.open('/aiidpro/dispute-resolutions', '_blank')
              }
            />
            <CommonButton
              kind='gray'
              classes='hover:!bg-red-500 hover:!text-white'
              title='Create Disputes'
              onAction={() => navigate(PATH_DASHBOARD.general.aiResolution)}
            />
          </Box>
        </Box>
        <Box className='mx-auto flex-1 w-full'>
          <CardWithContainer bg='gray' classes='h-full !p-2'>
            <ResolutionTable data={tableAccounts} />
          </CardWithContainer>
        </Box>
      </Box>
      <IconButton
        icon={ICONS.eye}
        title='View Details'
        classes='flex md:hidden gap-2 bg-gray-50 px-6 h-12'
        onAction={() => handleAIResolution()}
      />
    </CardWithContainer>
  );
}

export default connect(
  ({ account, dispute }) => ({
    account,
    dispute,
  }),
  {
    getAccount: getAccountThunk,
    getDisputes: getDisputesThunk,
  },
)(AIDisputeResolutions);
