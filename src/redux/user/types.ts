export type User = {
  id: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  phone: string;
  email: string;
  ssn: string;
  birthDate: Date;
  gender: string;
  allowSmsAlerts: boolean;
  allowMarketingEmails: boolean;
  createdAt: Date;
  updatedAt: Date;
};
