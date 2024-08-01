/* eslint-disable no-param-reassign */
import { format, max, parseISO, subMonths } from 'date-fns';

import { COLORS } from '../theme/palette';
import { AnyObject } from '../types';
import * as ICONS from './icons';
import * as IMAGES from './images';

const bureaus = [
  { name: 'TransUnion', key: 'transUnion' },
  { name: 'Experian', key: 'experian' },
  { name: 'Equifax', key: 'equifax' },
];

const getBureausValue = (_data: any, value: any, fallbackValue?: any) =>
  bureaus.reduce((acc: any, bureau) => {
    const item = _data?.find((i: any) => i.bureau === bureau.name);
    acc[bureau.key] = item ? value(item) : fallbackValue;
    return acc;
  }, {});

const groupByKey = (array: AnyObject[], key: string) => {
  return array.reduce((hash, obj) => {
    if (obj[key] === undefined) return hash;
    return Object.assign(hash, {
      [obj[key]]: (hash[obj[key]] || []).concat(obj),
    });
  }, {});
};

const groupAccounts = (array: AnyObject[]): AnyObject[] => {
  const groupedData = array
    .map((obj) => ({
      key: obj.number.replace(/\*/g, ''),
      data: obj,
    }))
    .sort((obj1, obj2) => obj2.key.length - obj1.key.length)
    .filter((obj) => obj.key.length)
    .reduce((hash: any, obj) => {
      if (obj.key === undefined) return hash;
      if (hash[obj.key]) {
        hash[obj.key] = hash[obj.key].concat(obj.data);
      } else {
        const keys = Object.entries(hash)
          .map(([_key, value]) => ({ key: _key, value }))
          .filter((entry) => entry.key.startsWith(obj.key))
          .map(({ key: _key }) => _key);
        if (keys.length) {
          hash[keys[0]] = hash[keys[0]].concat(obj.data);
        } else {
          hash[obj.key] = [obj.data];
        }
      }
      return hash;
    }, {});
  return Object.values(groupedData);
};

function getPrevious12Months(dates?: string[]) {
  let latestDate = new Date();
  if (dates) {
    const parsedDates = dates.map((date) => parseISO(date));
    latestDate = max(parsedDates);
  }
  const months = [];
  for (let i = 0; i < 12; i++) {
    const date = subMonths(latestDate, i);
    const formattedDate = format(date, 'MM/yy');
    months.push(formattedDate);
  }
  return months.reverse();
}

export {
  bureaus,
  COLORS,
  getBureausValue,
  getPrevious12Months,
  groupAccounts,
  groupByKey,
  ICONS,
  IMAGES,
};
