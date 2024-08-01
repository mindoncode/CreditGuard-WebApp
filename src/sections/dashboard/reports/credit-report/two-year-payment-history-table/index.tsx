import { Box } from '@mui/material';
import PropTypes, { type InferProps } from 'prop-types';
import React, { useEffect, useState } from 'react';

import { Text } from '../../../../../components';
import { AnyObject } from '../../../../../types';
import TableCell from './table-cell';

const TwoYearPaymentHistoryTablePropTypes = {
  data: PropTypes.any.isRequired,
};
type Props = InferProps<typeof TwoYearPaymentHistoryTablePropTypes> | AnyObject;

function TwoYearPaymentHistoryTable(props: Props) {
  const { data } = props;
  const [monthsHeader, setMonthsHeader] = useState<any[]>([]);
  const [yearsHeader, setYearsHeader] = useState<any[]>([]);
  const [transData, setTransData] = useState<any[]>([]);
  const [experianData, setExperianData] = useState<any[]>([]);
  const [equifaxData, setEquifaxData] = useState<any[]>([]);

  function sortData(arr: any[]) {
    const months = [
      'JAN',
      'FEB',
      'MAR',
      'APR',
      'MAY',
      'JUN',
      'JUL',
      'AUG',
      'SEP',
      'OCT',
      'NOV',
      'DEC',
    ];
    return arr.sort((a, b) => {
      const yearDiff = Number(b.year) - Number(a.year);
      if (yearDiff !== 0) {
        return yearDiff;
      }
      return (
        months.indexOf(b.month?.toUpperCase()) -
        months.indexOf(a.month?.toUpperCase())
      );
    });
  }

  useEffect(() => {
    if (data) {
      const tableMonthsHeader: any = [];
      const tableYearsHeader: any = [];
      const tableTransData: any = [];
      const tableExperianData: any = [];
      const tableEquifaxData: any = [];

      const getCreditData = (bureau: any) => {
        if (bureau.transUnion.length > 0) {
          return bureau.transUnion;
        }
        if (bureau.experian.length > 0) {
          return bureau.experian;
        }
        return bureau.equifax;
      };

      getCreditData(data[0]).forEach((item: any) => {
        tableYearsHeader.push(item.year);
        tableMonthsHeader.push(item.month);
      });

      sortData(data[0].transUnion).forEach((item: any) => {
        tableTransData.push(item.value);
      });
      sortData(data[0].experian).forEach((item: any) => {
        tableExperianData.push(item.value);
      });
      sortData(data[0].equifax).forEach((item: any) => {
        tableEquifaxData.push(item.value);
      });
      setMonthsHeader(tableMonthsHeader);
      setYearsHeader(tableYearsHeader);
      setTransData(tableTransData);
      setExperianData(tableExperianData);
      setEquifaxData(tableEquifaxData);
    }
  }, [data]);

  return (
    <Box className='flex flex-col w-full border border-gray-100 min-w-[1280px]'>
      <Box className='flex flex-row w-full border-b border-gray-100'>
        <Box className='w-[98px]'>
          <Text
            title='Month'
            classes='!text-xs !text-gray-800 !bg-white !px-2 !py-[6px]'
          />
        </Box>
        <Box className='flex flex-1 flex-row'>
          {monthsHeader.map((item, index) => (
            <TableCell data={item} key={`${`key${index}`}`} />
          ))}
        </Box>
      </Box>

      <Box className='flex flex-row w-full border-b border-gray-100'>
        <Box className='w-[98px]'>
          <Text
            title='Year'
            classes='!text-xs !text-gray-800 !bg-white !px-2 !py-[6px]'
          />
        </Box>
        <Box className='flex flex-1 flex-row'>
          {yearsHeader.map((item, index) => (
            <TableCell data={item} key={`${`key${index}`}`} />
          ))}
        </Box>
      </Box>

      <Box className='flex flex-row w-full border-b border-gray-100'>
        <Box className='w-[98px]'>
          <Text
            title='TransUnion'
            classes='!text-xs !text-gray-800 !bg-white !px-2 !py-[6px]'
          />
        </Box>
        <Box className='flex flex-1 flex-row'>
          {transData.map((item, index) => (
            <TableCell data={item} key={`${`key${index}`}`} bgColor='custom' />
          ))}
        </Box>
      </Box>

      <Box className='flex flex-row w-full border-b border-gray-100'>
        <Box className='w-[98px]'>
          <Text
            title='Experian'
            classes='!text-xs !text-gray-800 !bg-white !px-2 !py-[6px]'
          />
        </Box>
        <Box className='flex flex-1 flex-row'>
          {experianData.map((item, index) => (
            <TableCell data={item} key={`${`key${index}`}`} bgColor='custom' />
          ))}
        </Box>
      </Box>

      <Box className='flex flex-row w-full'>
        <Box className='w-[98px]'>
          <Text
            title='Equifax'
            classes='!text-xs !text-gray-800 !bg-white !px-2 !py-[6px]'
          />
        </Box>
        <Box className='flex flex-1 flex-row'>
          {equifaxData.map((item, index) => (
            <TableCell data={item} key={`${`key${index}`}`} bgColor='custom' />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default TwoYearPaymentHistoryTable;
