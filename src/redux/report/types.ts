import { AnyObject } from '../../types';

export type Report = {
  data?: AnyObject;
  reportId?: number;
  summary?: AnyObject[];
  scores?: AnyObject[];
  accounts?: AnyObject[];
  creditors?: AnyObject[];
  statements?: AnyObject[];
  inquiries?: AnyObject[];
  personalInformation?: AnyObject[];
};
