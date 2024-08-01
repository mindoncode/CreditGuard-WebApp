export type Any = any;
export type AnyObject = Record<string, any>;
export type AIDisputeTable = {
  id: number;
  color: string;
  status: string;
  transUnion: number;
  experian: number;
  equifax: number;
};
export type Account = {
  creditor: string;
  creditorId: string;
  number: string;
  type: string;
  typeDetail: string;
  bureauCode: string;
  status: string;
  monthlyPayment: number;
  balance: number;
  termMonths: number;
  highCredit: number;
  creditLimit: number;
  pastDue: number;
  paymentStatus: string;
  dateOpened: string;
  lastReported: string;
  lastActive: string;
  lastPayment: string | null;
  comments: string;
  remarks: string;
  bureau: string;
  paymentHistory: any[];
};

export type DisputeReason = {
  id: number;
  title: string;
  description: string;
  isCustom: boolean;
  actApplied: any[];
  filesAttached: any[];
  meta: Record<string, unknown>;
  disputeId: number;
  createdAt: string;
  updatedAt: string;
  disputeAccounts: DisputeAccount[];
};

export type DisputeAccount = {
  id: number;
  creditorId: string;
  number: string;
  bureau: string;
  status: string;
  disputeReasonId: number;
  createdAt: string;
  updatedAt: string;
};

export type DisputeRound = {
  id: number;
  round: number;
  status: string;
  lettersSent: null | any[];
  disputeId: number;
  createdAt: string;
  updatedAt: string;
};

export type Dispute = {
  id: number;
  disputeReasons: DisputeReason[];
  disputeRounds: DisputeRound[];
  userId: string;
  createdAt: string;
};
