import { AnyObject } from '../../types';

export type Protection = {
  goals: string[];
  familyMembers: string;
  identityMonitoring: string[];
  fraudProtection: string[];
  malwareAndVpn: string[];
  actionPlan: string[];
  emails: string[];
  phoneNumbers: string[];
  medicalIds: string[];
  bankAccounts: string[];
  drivingLicences: string[];
  passports: string[];
  family: AnyObject[];
};
