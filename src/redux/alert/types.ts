import { AnyObject } from '../../types';

export type Alert = {
  id: number;
  bureau: string;
  alertType: string;
  action: string;
  message: string;
  meta: any;
  reportId?: number;
  report?: AnyObject;
  createdAt?: Date;
};
