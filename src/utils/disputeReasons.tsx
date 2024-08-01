import { Plan } from './stripe';

export default [
  {
    title: 'Identity Theft Victim - Unauthorized Account',
    sections: [
      {
        label: 'Section 605B',
        title: '§ 605B [15 U.S.C. § 1681c-2]',
        details:
          'Block of information resulting from identity theft: Requires CRAs to block reporting of information that the consumer identifies as information that resulted from an alleged identity theft, within four business days of receiving proper documentation.',
      },
      {
        label: 'Section 609(e)',
        title: '§ 609(e) [15 U.S.C. § 1681g(e)]',
        details:
          'Access to business records for identity theft victims: Consumers have the right to request business transaction records to verify fraudulent accounts opened in their name.',
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Identity Theft - Incorrect Personal Information',
    sections: [
      {
        label: 'Section 605B',
        title: '§ 605B [15 U.S.C. § 1681c-2]',
        details:
          "Especially relevant for cases where identity theft leads to incorrect personal information appearing on one's credit report.",
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Fraudulent Inquiry on Report',
    sections: [
      {
        label: 'Section 605A',
        title: '§ 605A [15 U.S.C. § 1681c-1]',
        details:
          'Identity theft prevention; fraud alerts and active duty alerts: Allows consumers to place fraud alerts on their credit reports to prevent further fraudulent inquiries and accounts.',
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Identity Theft - Account Takeover',
    sections: [
      {
        label: 'Section 605B',
        title: '§ 605B [15 U.S.C. § 1681c-2]',
        details:
          "Particularly important for situations where an existing account is taken over by an identity thief, altering the rightful owner's information or creating fraudulent charges.",
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Unauthorized Credit Line Increase Due to Identity Theft',
    sections: [
      {
        label: 'Section 609(e)',
        title: '§ 609(e) [15 U.S.C. § 1681g(e)]',
        details:
          'This allows victims of identity theft to access and obtain documents that led to unauthorized changes in their accounts, including unauthorized credit line increases.',
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Identity Theft - Incorrect Public Record',
    sections: [
      {
        label: 'Section 611',
        title: '§ 611 [15 U.S.C. § 1681i]',
        details:
          "Procedure in case of disputed accuracy: Supports consumers'rights to dispute and correct inaccuracies in public records reported on their credit files due to identity theft.",
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Fraudulent Charges on Account',
    sections: [
      {
        label: 'Section 605B',
        title: '§ 605B [15 U.S.C. § 1681c-2]',
        details:
          'Requires CRAs to block fraudulent charges from appearing on credit reports once sufficient documentation is provided by the consumer.',
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Identity Theft - Account Wrongfully Sent to Collections',
    sections: [
      {
        label: 'Section 605B',
        title: '§ 605B [15 U.S.C. § 1681c-2]',
        details:
          'Involves blocking information about accounts that we re fraudulently opened or used and subsequently sent to collections.',
      },
      {
        label: 'Section 623(a)(6)',
        title: '§ 623(a)(6) [15 U.S.C. § 1681s-2(a)(6)]',
        details:
          "Furnishers' responsibility to report identity theft - related information to CRAs, which could include wrongful collections reporting due to identity theft.",
      },
    ],
    availableToPlan: [Plan.FTC_THEFT],
  },
  {
    title: 'Incorrect Personal Information',
    sections: [
      {
        label: 'Section 611',
        title: '§ 611 [15 U.S.C. § 1681i]',
        details:
          'Procedure in case of disputed accuracy: Consumers can dispute incorrect information on their credit report, requiring the credit reporting agency (CRA) to conduct a reasonable reinvestigation.',
      },
    ],
  },
  {
    title: 'Unrecognized Account',
    sections: [
      {
        label: 'Section 609(a)(1)',
        title: '§ 609(a)(1) [15 U.S.C. § 1681g(a)(1)]',
        details:
          "Disclosures to consumers: Requires CRAs to disclose all information in the consumer's file, including account information.",
      },
    ],
  },
  {
    title: 'Incorrect Account Status',
    sections: [
      {
        label: 'Section 623(a)(1) and (2)',
        title: '§ 623(a)(1) and (2) [15 U.S.C. § 1681s-2(a)(1) and (2)]',
        details:
          'Responsibilities of furnishers of information: Furnishers must provide accurate information to CRAs and correct inaccurate information.',
      },
    ],
  },
  {
    title: 'Outdated Information',
    sections: [
      {
        label: 'Section 605(a)',
        title: '§ 605(a) [15 U.S.C. § 1681c(a)]',
        details:
          'Requirements relating to information contained in consumer reports: Specifies the time frames after which certain information must be excluded from credit reports.',
      },
    ],
  },
  {
    title: 'Expired Inquiry',
    sections: [
      {
        label: 'Section 605(a)',
        title: '§ 605(a) [15 U.S.C. § 1681c(a)]',
        details:
          'Particularly subsections related to credit inquiries, which must not be reported after two years.',
      },
    ],
  },
  {
    title: 'Unauthorized Inquiry',
    sections: [
      {
        label: 'Section 604',
        title: '§ 604 [15 U.S.C. § 1681b]',
        details:
          "Permissible purposes of consumer reports: Only entities with a permissible purpose can make inquiries into a consumer's credit report.",
      },
    ],
  },
  {
    title: 'Zero Balance for Bankruptcy/Charge-off',
    sections: [
      {
        label: 'Section 623(a)(2)',
        title: '§ 623(a)(2) [15 U.S.C. § 1681s-2(a)(2)]',
        details:
          'Furnishers must update and correct reported information to reflect accurate account statuses, including zero balances when applicable.',
      },
    ],
  },
  {
    title: 'Inaccurate 30-Day Late Report',
    sections: [
      {
        label: 'Section 623(a)(1)',
        title: '§ 623(a)(1) [15 U.S.C. § 1681s-2(a)(1)]',
        details:
          'Furnishers of information are required to provide accurate information regarding payment history.',
      },
    ],
  },
  {
    title: 'Mistaken Identity',
    sections: [
      {
        label: 'Section 609(e)',
        title: '§ 609(e) [15 U.S.C. § 1681g(e)]',
        details:
          'Provides consumers the right to request business transaction records to verify or dispute information resulting from identity theft or similar errors.',
      },
    ],
  },
  {
    title: 'Duplicate Account',
    sections: [
      {
        label: 'Section 611',
        title: '§ 611 [15 U.S.C. § 1681i]',
        details:
          'Procedure in case of disputed accuracy: This section supports the right to dispute duplicative reporting of accounts.',
      },
    ],
  },
  {
    title: 'Incorrect Balance Reported',
    sections: [
      {
        label: 'Section 623(a)(1) and (2)',
        title: '§ 623(a)(1) and (2) [15 U.S.C. § 1681s-2(a)(1) and (2)]',
        details:
          'Responsibilities of furnishers: Furnishers must ensure the accuracy of reported balances.',
      },
    ],
  },
  {
    title: 'Incorrect Creditor Listed',
    sections: [
      {
        label: 'Section 623(a)(2)',
        title: '§ 623(a)(2) [15 U.S.C. § 1681s-2(a)(2)]',
        details:
          'Requires furnishers to correct and update information to accurately reflect the creditor information.',
      },
    ],
  },
  {
    title: 'Account Validation Needed',
    sections: [
      {
        label: 'Section 609(a)(1)',
        title: '§ 609(a)(1) [15 U.S.C. § 1681g(a)(1)]',
        details:
          'Consumers have the right to receive all information in their file, aiding in the validation of accounts.',
      },
    ],
  },
  {
    title: 'Inaccurate Account',
    sections: [
      {
        label: 'Section 623(a)(1)',
        title: '§ 623(a)(1) [15 U.S.C. § 1681s-2(a)(1)]',
        details:
          'Furnishers of information must provide accurate account information to CRAs.',
      },
    ],
  },
  {
    title: 'Inaccurate Payment History',
    sections: [
      {
        label: 'Section 623(a)(1) and (a)(5)',
        title: '§ 623(a)(1) and (a)(5)',
        details:
          'Furnishers must correct inaccuracies in payment histories and provide notification of dispute resolution outcomes.',
      },
    ],
  },
];
