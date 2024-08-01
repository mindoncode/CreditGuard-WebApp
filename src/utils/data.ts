import { DetailTabList } from '../sections/dashboard/protection/custom-tabs/types';
import { ICONS, IMAGES } from '.';

export const AiDisputeTableData = [
  {
    id: 1,
    type: 'Auto Loan',
    spensor: 'PNC Bank',
    transUnion: {
      enable: false,
      status: 'Negative',
    },
    experian: {
      enable: false,
      status: 'Negative',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    enable: false,
    icon: ICONS.autoLoanICon,
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 2,
    type: 'Credit Card',
    spensor: 'Wells Fargo',
    transUnion: {
      enable: false,
      status: 'Negative',
    },
    enable: false,
    experian: {
      enable: false,
      status: 'None',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    icon: ICONS.creditCardIcon,
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 3,
    type: 'Unknown',
    spensor: 'Bank Of America',
    transUnion: {
      enable: false,
      status: 'Negative',
    },
    enable: false,
    experian: {
      enable: false,
      status: 'None',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    icon: ICONS.bankIcon,
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 4,
    type: 'Credit Card',
    spensor: 'Wells Fargo',
    transUnion: {
      enable: false,
      status: 'Positive',
    },
    enable: false,
    experian: {
      enable: false,
      status: 'Positive',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    icon: ICONS.creditCardIcon,
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 5,
    icon: ICONS.autoLoanICon,
    type: 'Auto Loan',
    spensor: 'PNC Bank',
    enable: false,
    transUnion: {
      enable: false,
      status: 'Positive',
    },
    experian: {
      enable: false,
      status: 'Positive',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 6,
    type: 'Unknown',
    spensor: 'Bank Of America',
    enable: false,
    transUnion: {
      enable: false,
      status: 'Positive',
    },
    experian: {
      enable: false,
      status: 'Positive',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    icon: ICONS.bankIcon,
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
  {
    id: 7,
    type: 'Auto Loan',
    enable: false,
    spensor: 'PNC Bank',
    transUnion: {
      enable: false,
      status: 'Positive',
    },
    experian: {
      enable: false,
      status: 'Positive',
    },
    equifax: {
      enable: false,
      status: 'None',
    },
    reason: {
      title: '',
      description: '',
      attachDocumentsUrl: '',
    },
    icon: ICONS.autoLoanICon,
    history: [
      {
        option: 'Account#',
        data: {
          transUnion: '349543066748****',
          experian: '349543066748****',
          equifax: '349543066748****',
        },
      },
      {
        option: 'Account Type',
        data: {
          transUnion: 'Revolving',
          experian: 'Revolving',
          equifax: 'Revolving',
        },
      },
      {
        option: 'Account Type - Detail',
        data: {
          transUnion: 'Credit Card',
          experian: 'Credit Card',
          equifax: 'Credit Card',
        },
      },
      {
        option: 'Bureau Code',
        data: {
          transUnion: 'Individual',
          experian: 'Individual',
          equifax: 'Individual',
        },
      },
      {
        option: 'Account Status',
        data: {
          transUnion: 'Open',
          experian: 'Open',
          equifax: 'Open',
        },
      },
      {
        option: 'Monthly Payment',
        data: {
          transUnion: '$80.00',
          experian: '$80.00',
          equifax: '$80.00',
        },
      },
      {
        option: 'Date Opened',
        data: {
          transUnion: '12/12/2022',
          experian: '12/12/2022',
          equifax: '12/12/2022',
        },
      },
      {
        option: 'Balance',
        data: {
          transUnion: '$1,349.00',
          experian: '$1,349.00',
          equifax: '$1,349.00',
        },
      },
      {
        option: 'High Credit',
        data: {
          transUnion: '$1,799.00',
          experian: '$1,799.00',
          equifax: '$1,799.00',
        },
      },
      {
        option: 'Credit Limit',
        data: {
          transUnion: '$2,400.00',
          experian: '$2,400.00',
          equifax: '$2,400.00',
        },
      },
      {
        option: 'Past Due',
        data: {
          transUnion: '$0.00',
          experian: '$0.00',
          equifax: '$0.00',
        },
      },
    ],
  },
];

export const CreditMonitoringTalbeData = [
  {
    id: 1,
    alertDate: '5/12/2024',
    alertType: 'SSN Trace',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 2,
    alertDate: '5/9/2024',
    alertType: 'SSN Trace',
    source: 'EQUIFAX',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 3,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'EQUIFAX',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 4,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 5,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 6,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 7,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
  {
    id: 8,
    alertDate: '5/9/2024',
    alertType: 'Updated Account',
    source: 'TransUnion',
    options: {
      type: 'credit',
      optionsData: [
        {
          title: 'Reported By',
          content: 'WELLS FARGO CARD SERVICES',
        },
        {
          title: 'Balance Amount',
          content: '$1.00',
        },
        {
          title: 'Open Date',
          content: '02/01/2023',
        },
        {
          title: 'Comment',
          content: 'Consumer disputes-reinvestigation in process',
        },
      ],
    },
  },
];

export const Documents = [
  { id: 1, title: 'Social Security Card', key: 'social-security-card' },
  { id: 2, title: 'Photo ID', key: 'photo-id' },
  { id: 3, title: 'Utility Bill', key: 'utilit-bill' },
];

export const TableData = [
  {
    id: 1,
    status: 'Unspecified',
    color: '#60CAE4',
    transUnion: 0,
    experian: 1,
    equifax: 0,
  },
  {
    id: 2,
    status: 'Positive',
    color: '#82C441',
    transUnion: 7,
    experian: 7,
    equifax: 5,
  },
  {
    id: 3,
    status: 'Deleted',
    color: '#82C441',
    transUnion: 5,
    experian: 1,
    equifax: 3,
  },
  {
    id: 4,
    status: 'Resolved',
    color: '#82C441',
    transUnion: 0,
    experian: 1,
    equifax: 0,
  },
  {
    id: 5,
    status: 'Updated',
    color: '#82C441',
    transUnion: 0,
    experian: 2,
    equifax: 0,
  },
  {
    id: 6,
    status: 'In Dispute',
    color: '#FF802D',
    transUnion: 3,
    experian: 1,
    equifax: 1,
  },
  {
    id: 7,
    status: 'Verified',
    color: '#DC425F',
    transUnion: 0,
    experian: 0,
    equifax: 0,
  },
  {
    id: 8,
    status: 'Negative',
    color: '#DC425F',
    transUnion: 2,
    experian: 1,
    equifax: 2,
  },
  {
    id: 9,
    status: 'Bureau Letters',
    color: '#AFADAB',
    transUnion: 0,
    experian: 0,
    equifax: 0,
  },
];

export const CreditSummaries = [
  { id: 1, value: '15', title: 'Open Accounts' },
  { id: 2, value: '10', title: 'Hard Inquiries' },
  { id: 3, value: '97%', title: 'Credit Utilizatoin' },
  { id: 4, value: '98%', title: 'Negative Accounts' },
  { id: 5, value: '8%', title: 'Debt to Income Ratio' },
];

/// //////////// Popular Prompts /////////////////////

export const insightTyps = [
  'Credit Score Management',
  'Loan and Interest Rates',
  'Identity Theft and Fraud',
  'Collections and Delinquencies',
  'Credit Utilization',
  'Credit Inquiries',
  'Account History and Types',
  'Public Records and Legal Aspects',
  'Automotive Purchasing',
  'Home Purchasing',
];

export const InsightsPrompts = [
  {
    id: 1,
    title: 'Credit Score Management',
    data: [
      'What specific actions can boost my credit score within the next three months?',
      'Identify the most significant recent change to my credit report and its impact.',
      'How does my credit score align with the national average, and what steps can improve my standing?',
      'Which items on my credit report should I prioritize for dispute or correction?',
      'What patterns in my credit history could be signaling red flags to lenders?',
      'What role does the diversity of credit accounts play in my current credit score, and should I consider opening a new type of account?',
      'In terms of improving my credit score, how important is it to pay down existing debt versus seeking new credit?',
      'What is the impact of co-signing loans on my credit score, and what precautions should I take if considering it?',
    ],
  },
  {
    id: 2,
    title: 'Loan and Interest Rates',
    data: [
      'What specific actions can boost my credit score within the next three months?',
      'Identify the most significant recent change to my credit report and its impact.',
      'How does my credit score align with the national average, and what steps can improve my standing?',
      'Which items on my credit report should I prioritize for dispute or correction?',
      'What patterns in my credit history could be signaling red flags to lenders?',
      'How does consolidating multiple loans affect my overall interest rates and credit score?',
      'How do loan deferments or forbearances impact interest accumulation and my credit score?',
      'How does the length of a loan term affect the total interest paid and my credit score?',
    ],
  },
  {
    id: 3,
    title: 'Identity Theft and Fraud',
    data: [
      'How can I set up alerts on my credit report for suspicious activities?',
      'How often should I review my report for signs of identity theft?',
      'Are there any protective measures on my report currently, like a freeze or fraud alert?',
      'What are the latest tools or services recommended for enhancing the security of my credit information?',
      'What immediate actions are crucial upon detecting unauthorized accounts?',
      'How does the length of a loan term affect the total interest paid and my credit score?',
      'What role does a credit freeze play in protecting against identity theft, and how can I implement one?',
      'How do I go about removing fraudulent accounts from my credit report effectively?',
    ],
  },
  {
    id: 4,
    title: 'Collections and Delinquencies',
    data: [
      'How many accounts in collections do I currently have on my report?',
      `What's the oldest delinquency on my report, and when will it be removed?`,
      'How much total debt is currently in collections on my report?',
      'Identify the oldest delinquency on my report and its scheduled removal date.',
      'What steps can I take to resolve accounts in collections and improve my credit score?',
      'How does the age of a delinquent account affect my credit score and dispute strategies?',
      'How can I use debt validation to challenge and potentially remove collections from my credit report?',
      'What are the legal limitations for collectors reporting delinquent debts, and how can this be used to my advantage?',
    ],
  },
  {
    id: 5,
    title: 'Credit Utilization',
    data: [
      'Which credit cards on my report have the highest utilization rates?',
      'How much would I need to pay down on my highest balance card to improve my utilization rate?',
      'Are there any credit limits that have been recently reduced on my report?',
      'How does my total available credit compare to my total debt?',
      'How can spreading my debt across different credit cards instead of maxing out a single one improve my credit score?',
      'Is consolidating my credit card debt into one account a good strategy for lowering my utilization?',
      'What impact will requesting a credit limit increase on one or more cards have on my utilization ratio?',
      'How do lender-initiated credit limit reductions affect my credit health, and how can I counteract these changes?',
    ],
  },
  {
    id: 6,
    title: 'Credit Inquiries',
    data: [
      'How many credit inquiries are considered too many within a year, and how does this affect my credit score?',
      'Can you explain the difference between hard and soft inquiries, and which one impacts my credit score?',
      'What is the typical point deduction from my credit score for each hard inquiry, and how long does this impact last?',
      'How can I manage credit inquiries to minimize their impact on my credit score throughout the year?',
      'What strategies can I use to dispute or remove unauthorized hard inquiries from my credit report?',
      'Is there a strategy to space out credit applications to avoid significant score reductions?',
      'Can you detail how long hard inquiries remain on my report and their diminishing impact over time?',
      'What steps should I take immediately upon noticing an unauthorized or incorrect hard inquiry on my report?',
    ],
  },
  {
    id: 7,
    title: 'Account History and Types',
    data: [
      'What is the average age of my credit accounts, and how does this affect my credit score?',
      'How can the mix of credit accounts on my report enhance my creditworthiness?',
      'Identify the oldest credit account on my report and its impact on my credit history.',
      'How does having a variety of credit account types benefit my overall credit health?',
      `What steps can I take to improve the diversity of my credit account types for a better credit score?',
      'How does the length of my credit history contribute to my overall credit score, and what's an ideal timeline?`,
      'How crucial is it to maintain a balance between revolving and installment accounts on my credit report?',
      `What's the role of credit account diversity in strengthening my credit profile, and how can I improve it?`,
    ],
  },
  {
    id: 8,
    title: 'Public Records and Legal Aspects',
    data: [
      'How long will the public records on my report affect my credit score?',
      `What are my rights if I believe there's an error related to a public record on my report?`,
      'How can I challenge or dispute a public record on my report?',
      'What documentation will I need to dispute a public record on my credit report?',
      'How do different types of public records affect my credit score differently?',
      'For how long do bankruptcy records impact my credit, and is there a way to minimize this duration?',
      'Can disputing inaccuracies in public records improve my credit score, and what evidence is required?',
      'Understanding the impact of court judgments on my credit score: What can I do about it?',
    ],
  },
  {
    id: 9,
    title: 'Automotive Purchasing',
    data: [
      'Based on my current credit report, what auto loan rates might I qualify for?',
      'Are there any auto loans or inquiries related to auto financing on my report?',
      'What measures can I take to boost my eligibility for favorable auto loan terms?',
      'What is the minimum credit score typically required for zero or low-interest auto financing offers?',
      'How can leasing a vehicle affect my credit score compared to purchasing one?',
      'What auto loan options are available based on my current credit health, and how can I secure the best deal?',
      'Proactive measures to attain favorable auto loan terms: What credit score improvements are necessary?',
      'Leasing vs. Buying: Analyzing the credit implications of each option for automotive acquisition.',
    ],
  },
  {
    id: 10,
    title: 'Home Purchasing',
    data: [
      'Based on my current credit report, what mortgage rates might I qualify for?',
      'Are there any factors on my report that could hinder my chances of getting a home loan?',
      'How does my credit utilization impact my eligibility for competitive mortgage rates?',
      'What specific credit repair actions should I prioritize to enhance my mortgage application?',
      'What are the key differences between fixed-rate and adjustable-rate mortgages in terms of credit requirements?',
      'Identifying home loan barriers: Which report elements might need attention for a smoother loan process?',
      'Understanding mortgage types: How your credit influences the choice between fixed-rate and adjustable-rate mortgages.',
      'Preparing Your Credit for a Home Purchase: Focus on crucial credit improvements for a stronger mortgage application.',
    ],
  },
];

export const FinancialLitercyInsightTyeps = [
  'Personal Financial Planning',
  'Future Financial Goals',
  'Understanding Credit Basics',
  'Debt Management and Reduction',
  'Building and Rebuilding Credit',
];

export const FinancialInsights = [
  {
    id: 1,
    title: 'Personal Financial Planning',
    data: [
      'How can I allocate my budget to start an emergency fund while managing current debts?',
      'What strategies are effective for diversifying investments considering my financial standing?',
      'Identify habits in my spending patterns that could be redirected towards savings and investments.',
      'Based on my financial health, what retirement planning steps should I prioritize now?',
      'How can I adjust my financial plan to better prepare for major life events, according to my credit report insights?',
      'How do different investment strategies cater to varying risk tolerances and financial situations?',
      'What planning strategies are recommended for major life events based on general financial principles?',
      'What are foundational steps in retirement planning for different age groups?',
    ],
  },
  {
    id: 2,
    title: 'Future Financial Goals',
    data: [
      'What steps should I take to prepare for buying a home, considering my current credit health?',
      'How can I strategize for future large purchases, like a car or vacation, based on my credit report?',
      'What financial milestones should I aim for in the next 5 years considering my current credit status?',
      'Given my debt-to-asset ratio, what retirement savings strategies should I adopt?',
      'How can I leverage my credit report insights to set and achieve financial milestones over the next decade?',
      'What broad strategies help in aligning financial planning with future aspirations and credit health?',
      'What planning steps are critical when aiming for future large-scale investments?',
      'What are key financial milestones to aim for within the next five years?',
    ],
  },
  {
    id: 3,
    title: 'Understanding Credit Basics',
    data: [
      'How is my credit score calculated, and what factors play the biggest role?',
      `What's the difference between secured and unsecured credit, and how do they affect my report?`,
      'How can I differentiate between good debt and bad debt based on my report?',
      'What are the implications of having too many credit cards on my credit report?',
      'How do different types of loans, like personal, auto, or student loans, impact my credit differently?',
      'Recognizing beneficial versus harmful debt: A strategic overview.',
      'Essential strategies for optimizing credit score components.',
      'The strategic approach to balancing different types of debt for credit improvement.',
    ],
  },
  {
    id: 4,
    title: 'Debt Management and Reduction',
    data: [
      'How can I strategize to pay off my highest interest debts first?',
      'What are the implications of consolidating my debts based on my current credit report?',
      'How can I negotiate with creditors to reduce interest rates or settle debts?',
      `What's the impact of making only minimum payments on my credit cards, according to my report?`,
      'How can I create a debt reduction plan that aligns with my financial goals?',
      'Tactics for negotiating better terms with creditors.',
      `Best practices for settling debts with lenders for less than what's owed?`,
      'Considering debt consolidation: When is it financially savvy?',
    ],
  },
  {
    id: 5,
    title: 'Building and Rebuilding Credit',
    data: [
      'What steps can I take to build credit if I have a limited credit history?',
      'How can I rebuild my credit after a major financial setback, like bankruptcy?',
      'What are the best practices for using credit cards to improve my credit score?',
      'How long does it typically take to see improvements in my credit score after positive financial actions?',
      'How can diversified credit activities accelerate rebuilding my credit profile?',
      'Over what period can one expect to observe credit score improvements with consistent positive financial behaviors?',
      'After significant financial distress, what strategies are crucial for credit restoration?',
      'What is the estimated timeline for witnessing credit score gains after implementing financial improvements?',
    ],
  },
];
export const FinancialEmpowermentInsightsTypes = [
  `Understanding the FCRA's Power`,
  'Your Right to Information (Section 609)',
  'Addressing Inaccurate or Unverifiable Information (FCRA 611(a)(5)(A)(i))',
  'Civil Liability for Noncompliance (Section 617)',
  'Duties of Furnishers of Information to Consumer Reporting Agencies (Sec. 623)',
];
export const FinancialEmpowermentInsights = [
  {
    id: 1,
    title: `Understanding the FCRA's Power`,
    data: [
      'What is the Fair Credit Reporting Act (FCRA), and how does it protect consumers?',
      'How does the FCRA ensure the accuracy and fairness of credit reporting?',
      'Why is it crucial for consumers to be familiar with the FCRA?',
      'How does the FCRA empower consumers to challenge inaccuracies on their credit reports?',
      'What are the key sections of the FCRA that every consumer should know?',
      'What protections does the FCRA offer to consumers against credit errors?',
      'Which FCRA provisions are most beneficial for consumers to understand?',
      'In what ways does the FCRA defend consumers in the credit system?',
    ],
  },
  {
    id: 2,
    title: 'Your Right to Information (Section 609)',
    data: [
      'What does Section 609 of the FCRA entitle me to?',
      'How can I use Section 609 to obtain all the information in my credit file?',
      'What should I do if I find inaccurate information after obtaining my credit file under Section 609?',
      'How can Section 609 empower me to challenge and request the removal of inaccuracies?',
      `What are the implications for credit reporting agencies if they don't comply with Section 609 requests?`,
      'In what ways does Section 609 enable me to verify the accuracy of my credit information?',
      'How does Section 609 empower me to access detailed credit report information?',
      'What information can I request under Section 609 of the FCRA?',
    ],
  },
  {
    id: 3,
    title:
      'Addressing Inaccurate or Unverifiable Information (FCRA 611(a)(5)(A)(i))',
    data: [
      'How does FCRA 611(a)(5)(A)(i) help consumers ensure the accuracy of their credit reports?',
      'What does the reinvestigation process entail under FCRA 611(a)(5)(A)(i)?',
      'How can I invoke FCRA 611(a)(5)(A)(i) to correct inaccuracies in my credit report?',
      `Credit bureaus' obligations under FCRA 611(a)(5)(A)(i) for consumer disputes.`,
      'How does FCRA 611(a)(5)(A)(i) empower consumers to ensure their credit reports are a true reflection of their credit history?',
      `Understanding the 'reinvestigation' clause under FCRA 611(a)(5)(A)(i).`,
      'What mechanism does FCRA 611(a)(5)(A)(i) provide for verifying credit report accuracy?',
      'The role of credit reporting agencies in adhering to FCRA 611(a)(5)(A)(i) guidelines.',
    ],
  },
  {
    id: 4,
    title: 'Civil Liability for Noncompliance (Section 617)',
    data: [
      'Could you elaborate on the types of consumer protections offered by Section 617 of the Fair Credit Reporting Act?',
      'In what ways does Section 617 of the FCRA ensure accountability on the part of credit reporting agencies for inaccuracies or errors in credit reports?',
      'What might be the repercussions for credit reporting agencies if they are found in noncompliance with the stipulations of Section 617 of the FCRA?',
      'If a consumer suspects negligence by a credit reporting agency, how might they go about initiating a claim under Section 617 of the FCRA?',
      'Can you detail the kinds of damages or remedies that Section 617 of the FCRA makes available to consumers who have been wronged by inaccuracies in their credit reports?',
      'Can you explain the process and criteria under Section 617 of the FCRA for determining when a credit reporting agency is liable for civil damages to a consumer?',
      'What specific types of errors or noncompliance by a credit reporting agency are actionable under Section 617, and what evidence is typically required to pursue such a case?',
      'Are there any caps or limits on the damages that a consumer can seek under Section 617 of the FCRA, and how does the statute address punitive damages?',
    ],
  },
  {
    id: 5,
    title:
      'Duties of Furnishers of Information to Consumer Reporting Agencies (Sec. 623)',
    data: [
      'What responsibilities do lenders and creditors have under Section 623 of the FCRA?',
      'How does Sec. 623 ensure the accuracy of the information provided to credit reporting agencies?',
      'What can I do if a furnisher provides inaccurate information about me to a credit reporting agency?',
      'How does Section 623 protect me from outdated negative information on my credit report?',
      'If I dispute a reported item under Section 623, what specific actions must the furnisher take to investigate and resolve the dispute?',
      'In the context of Section 623, what are the precise accuracy verification responsibilities of creditors, and how do they protect consumer credit reports?',
      'Detail the procedural requirements set by Section 623 for furnishers upon receiving a consumer dispute about reported credit information.',
      'Identify the compulsory measures Section 623 imposes on lenders to validate and correct credit information, underscoring how these measures serve consumer interests.',
    ],
  },
];
export const FinancialEmpowermentForEntrepreneursTypes = [
  'Fundamentals of Raising Capital',
  'Smart Investment Practices for Entrepreneurs',
  'Retirement Planning Strategies',
  'Financial Management for Business Growth',
];
export const FinancialEmpowermentForEntrepreneurs = [
  {
    id: 1,
    title: 'Fundamentals of Raising Capital',
    data: [
      'Identify capital-raising strategies optimized for my current credit situation.',
      'How can I use my credit report to strengthen my pitch to investors?',
      'Advise on the most suitable financing option for my business, considering my credit score.',
      'What government funding am I eligible for, based on my credit report?',
      'Recommend steps to improve my business credit score for better funding terms.',
      'Tailor my investor negotiation strategy to highlight my credit strengths.',
      'Estimate the funding amount I can raise with my current credit status.',
      'Develop a plan to increase my funding potential by improving my credit score.',
    ],
  },
  {
    id: 2,
    title: 'Smart Investment Practices for Entrepreneurs',
    data: [
      'Suggest investment strategies that align with my credit profile.',
      'Guide me in using my credit history to make informed business investment decisions.',
      'Recommend tax-smart investment avenues for entrepreneurs like me.',
      'Identify fintech tools that fit my credit situation for investment management.',
      'Create an emergency fund strategy reflecting my credit health.',
      'Advise on enhancing my investment portfolio to improve my credit score.',
      'How should I select financial advisors based on my credit standing?',
      'Plan long-term investments to support both my business growth and credit improvement.',
    ],
  },
  {
    id: 3,
    title: 'Retirement Planning Strategies',
    data: [
      'Tailor retirement planning advice based on my credit report insights.',
      'Balance my business investments and retirement savings effectively.',
      'Identify retirement savings instruments suited to my credit history.',
      `Strategize my business's role in my retirement, considering my credit.`,
      'Calculate retirement savings goals according to my credit status.',
      `Mitigate inflation's impact on my retirement savings, guided by my credit health.`,
      'Maximize retirement contributions with an eye on my credit improvement.',
      'Outline a timeline for achieving retirement readiness, incorporating my credit report.',
    ],
  },
  {
    id: 4,
    title: 'Financial Management for Business Growth',
    data: [
      'Analyze cash flow improvement strategies, leveraging my credit report.',
      'Formulate a debt management plan that reflects my credit situation.',
      'Utilize my credit report for strategic business expansion decisions.',
      'Identify financial risks and mitigations from my credit history.',
      'Recommend technology for financial management based on my credit report.',
      'Plan for a major business expenditure with insights from my credit status.',
      'Enhance my financial literacy to support credit improvement and business growth.',
      `Assess global economic trends' impact on my business, using my credit report.`,
    ],
  },
];
export const IdentifyTheftRecoveryInsightsTypes = [
  'Blocking Information from Identity Theft (Section 605B)',
  'Understanding the FTC Complaint Process',
  'Utilizing Your FTC Complaint in Disputes',
  'Leveraging the Fair Credit Reporting Act (FCRA) for Recovery',
  'Educating and Protecting Yourself for the Future',
];
export const IdentifyTheftRecoveryInsights = [
  {
    id: 1,
    title: 'Blocking Information from Identity Theft (Section 605B)',
    data: [
      'How does Section 605B of the FCRA help victims of identity theft?',
      'What steps should I take if I believe the information on my credit report resulted from identity theft?',
      'How promptly must a credit reporting agency act upon my request under Section 605B?',
      'What are my rights if a credit reporting agency refuses to block information I believe is due to identity theft?',
      `How can I ensure that blocked information doesn't reappear on my report?`,
      'After I submit a request to block information under Section 605B, how quickly is a credit reporting agency required to act?',
      'If a credit reporting agency does not comply with my Section 605B request to block information stemming from identity theft, what actions can I take?',
      'How does an official identity theft report bolster a request to block information under Section 605B?',
    ],
  },
  {
    id: 2,
    title: 'Understanding the FTC Complaint Process',
    data: [
      'What is the significance of filing an FTC identity theft complaint?',
      'How do I file an identity theft complaint with the FTC?',
      'What information will I need to provide when filing my FTC complaint?',
      'How can the FTC complaint assist in my recovery process?',
      'What is the role of the FTC in combating identity theft?',
      'How is an FTC identity theft complaint used in legal or dispute processes with creditors or credit bureaus?',
      'How does filing an FTC complaint contribute to the long-term protection of a victim’s personal information?',
      'How does the FTC assist victims in the dispute resolution process with financial institutions or credit reporting agencies after an identity theft complaint is filed?',
    ],
  },
  {
    id: 3,
    title: 'Utilizing Your FTC Complaint in Disputes',
    data: [
      'How do I use my FTC complaint number in credit report disputes?',
      'Why is it beneficial to include my FTC complaint number when challenging fraudulent accounts?',
      'What response should I expect from credit bureaus when I include my FTC complaint number in disputes?',
      'How does the FTC complaint support my claim of identity theft?',
      'In what ways does presenting your FTC complaint bolster your claim of identity theft during the dispute process?',
      'How do you initiate a dispute over your credit report using your FTC complaint, and what information should accompany your dispute?',
      'How can including an FTC complaint number potentially influence the outcome of your dispute with credit reporting agencies or creditors?',
      'How can an FTC complaint number be leveraged in negotiations with creditors regarding fraudulent charges or accounts?',
    ],
  },
  {
    id: 4,
    title: 'Leveraging the Fair Credit Reporting Act (FCRA) for Recovery',
    data: [
      'What protections does the FCRA offer specifically to victims of identity theft, and how do these protections facilitate recovery?',
      'Which sections of the FCRA should victims refer to when seeking to challenge and remove fraudulent accounts from their credit reports?',
      'What obligations do credit bureaus have under the FCRA once identity theft is reported to them, and how do these obligations affect the dispute process?',
      'How can victims ensure that credit bureaus are adhering to FCRA guidelines throughout the recovery process from identity theft?',
      'What does the FCRA say about a consumer’s right to dispute information directly with the furnishers of that information, and how can this be used in identity theft cases?',
      'How does the FCRA enable victims to block information resulting from identity theft from appearing on their credit report, and what is the procedure?',
      'What are the specific investigation requirements placed on credit bureaus by the FCRA upon receiving a notice of identity theft, and how thorough must these investigations be?',
      'How does the Federal Trade Commission (FTC) enforce the provisions of the FCRA related to identity theft, and what resources does the FTC offer for victims?',
    ],
  },
  {
    id: 5,
    title: 'Educating and Protecting Yourself for the Future',
    data: [
      'If a previously resolved fraudulent account reappears on my credit report, what immediate steps should I take to rectify the situation?',
      'After experiencing identity theft, what strategies can I implement to further strengthen the security of my personal and financial information?',
      'What are some of the most common mistakes people make after recovering from identity theft that might put them at risk again, and how can these be avoided?',
      'How can fraud alerts and credit freezes be used as long-term strategies to protect against future incidents of identity theft?',
      'How can improving my financial literacy help in protecting against future identity theft, and what resources are recommended for this purpose?',
      'Are identity theft protection services beneficial for long-term security, and what features should I look for in choosing one?',
      'How can I use technology, like password managers and two-factor authentication, to enhance my security against future identity theft?',
      'What system should I have in place for documenting and reporting suspicious activities quickly to prevent potential identity theft?',
    ],
  },
];
export const IdentifyTheftInsightsTypes = [
  'Understanding Identity Theft',
  'Prevention and Protection',
  'Immediate Actions After Identity Theft',
  'Recovery and Resolution',
  'Long-Term Impacts and Monitoring',
];
export const IdentifyTheftInsights = [
  {
    id: 1,
    title: 'Understanding Identity Theft',
    data: [
      'What are the most common signs of identity theft on a credit report?',
      'How can different types of identity theft, like account takeover or synthetic identity theft, affect my report?',
      'How can I differentiate between a simple credit report error and potential identity theft?',
      'What immediate actions should I take upon detecting unauthorized activities indicative of identity theft?',
      'What resources are available for victims of identity theft to ensure a full financial recovery?',
      `What documentation is crucial to gather and prepare when you've identified potential identity theft on your credit report?`,
      'How can consumers work with their banks or credit card issuers to resolve issues stemming from identity theft?',
      'Is identity theft insurance beneficial, and what aspects of recovery can it assist with for victims of identity theft?',
    ],
  },
  {
    id: 2,
    title: 'Prevention and Protection',
    data: [
      'What steps can I take to protect my personal information from identity theft?',
      'How can I set up alerts or monitoring services to notify me of suspicious activities on my credit report?',
      'What are the best practices for creating and managing passwords to protect my online accounts?',
      'How often should I review my credit report for signs of identity theft?',
      'What are the benefits of a credit freeze or fraud alert in terms of identity theft prevention?',
      'What are key indicators of phishing attempts, and how can individuals protect themselves from falling victim to these schemes aimed at stealing personal information?',
      'How frequently should one review their credit report to effectively catch and mitigate potential signs of identity theft early?',
      'How can individuals ensure the security of their financial transactions to prevent identity theft?',
    ],
  },
  {
    id: 3,
    title: 'Immediate Actions After Identity Theft',
    data: [
      `I suspect I'm a victim of identity theft; what are the first steps I should take?`,
      'How do I place a fraud alert on my credit report?',
      'What agencies or organizations should I contact immediately after discovering potential identity theft?',
      'How can I secure my financial accounts to prevent further unauthorized access?',
      'What documentation should I gather and maintain after detecting identity theft?',
      'How does one prepare an identity theft affidavit, and why is it important in the process of disputing unauthorized transactions and accounts?',
      'What are the steps to freeze your credit reports at all major credit bureaus, and how does this protect against further identity theft?',
      'When should you consider consulting a lawyer about your identity theft case, and what kind of legal assistance can they provide?',
    ],
  },
  {
    id: 4,
    title: 'Recovery and Resolution',
    data: [
      'What is the process for disputing fraudulent accounts or charges on my credit report?',
      'How can I work with creditors to resolve debts that resulted from identity theft?',
      'What rights do I have as a victim of identity theft under federal law?',
      'How long does it typically take to resolve identity theft issues on a credit report?',
      'Are there any specialized services or agencies that can assist in the recovery process after identity theft?',
      'After identity theft, what are the key steps to resolve your credit disputes and restore your financial reputation?',
      'How should victims approach the closure of fraudulent accounts opened in their name, and what information will they need?',
      'Which government agencies offer support to identity theft victims, and how can these resources be utilized effectively?',
    ],
  },
  {
    id: 5,
    title: 'Long-Term Impacts and Monitoring',
    data: [
      'How can identity theft affect my credit score in the long run?',
      'What steps should I take to monitor my credit and personal information after experiencing identity theft?',
      `How can I ensure that resolved identity theft issues don't reappear on my credit report?`,
      'Are there any long-term services or tools I should consider for continuous monitoring after identity theft?',
      'How can I educate and protect my family members from potential identity theft?',
      'How should one evaluate and choose a monitoring service for long-term protection against identity theft?',
      'What legal protections are in place to support victims of identity theft in the long term, and how can individuals stay informed about these?',
      'How should one manage and follow up on credit report disputes to ensure long-term accuracy and security of their credit history?',
    ],
  },
];

/// ////////////// end popular //////////////////

export const IdentifyResotrationDatas = [
  {
    id: 1,
    title: 'AI Theft Recovery',
    description:
      'Learn more about how to protect and restore your identity using AIIDPRO.',
    icon: ICONS.recoveryIcon,
    buttonName: 'Learn More',
    link: '/aiidpro/theft-recovery',
  },
  {
    id: 2,
    title: ' AI Advisor is ready to help you',
    description: 'with identity theft, protection, recovery issues, and more.',
    icon: ICONS.advisorIcon,
    buttonName: 'View prompts',
    link: '/aiidpro/dispute-resolutions',
  },
  {
    id: 3,
    title: 'Key Legal Rights',
    description:
      'Quickly tap into FCRA statutes § 605A and § 605B. Learn how to shield against identity theft and block false info. ',
    icon: ICONS.keyIcon,
    bg: IMAGES.fingerPrint,
    buttonName: 'Learn Legal Rights',
    link: '/dashboard/shield-info',
  },
];
export const PopularPromptCategoryDatas = [
  {
    id: 1,
    title: 'Insights into Your Credit Profile',
    icon: ICONS.insightsIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/insight',
  },
  {
    id: 2,
    title: 'Financial Literacy Insights',
    icon: ICONS.coinIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/financialLiteracy',
  },
  {
    id: 3,
    title: 'FCRA Empowerment: Financial Literacy Insights',
    icon: ICONS.fcraEmpowermentIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/fcra-empowerment',
  },
];

export const AllPopularPromptCategoryDatas = [
  {
    id: 1,
    title: 'Insights into Your Credit Profile',
    icon: ICONS.insightsIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/insight',
  },
  {
    id: 2,
    title: 'Financial Literacy Insights',
    icon: ICONS.coinIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/financialLiteracy',
  },
  {
    id: 3,
    title: 'Financial Empowerment for Entrepreneurs',
    icon: ICONS.briefCaseCheckICon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/entrepreneurs',
  },
  {
    id: 4,
    title: 'FCRA Empowerment Insights',
    icon: ICONS.fcraEmpowermentIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/fcra-empowerment',
  },
  {
    id: 5,
    title: 'Identity Theft Insights',
    icon: ICONS.userBanIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/identifyTheft',
  },
  {
    id: 6,
    title: 'Identity Theft Recovery Insights',
    icon: ICONS.userShieldIcon,
    buttonName: 'Show prompts',
    link: '/dashboard/advisor/prompts/recovery',
  },
];

export const creditPopupInformations = {
  leftSection: [
    {
      id: 1,
      label: 'OK',
      description: 'Current',
      bgColor: '!bg-green-500',
    },
    {
      id: 2,
      label: '',
      description: 'No Data Provided*',
      bgColor: '!bg-white',
    },
    {
      id: 3,
      label: '',
      description: 'No Data Provided',
      bgColor: '!bg-green-100',
    },
    {
      id: 4,
      label: '30',
      description: '30 Days Late',
      bgColor: '!bg-yellow',
    },
    {
      id: 5,
      label: '60',
      description: '60 Days Late',
      bgColor: '!bg-orange',
    },
    {
      id: 6,
      label: '90',
      description: '90 Days Late',
      bgColor: '!bg-red-500',
    },
    {
      id: 7,
      label: '120',
      description: '120 Days Late',
      bgColor: '!bg-red-600',
    },
  ],
  rightSection: [
    {
      id: 1,
      label: '150',
      description: '150 Days Late',
      bgColor: '!bg-green-500',
    },
    {
      id: 2,
      label: '180',
      description: '180 Days Late',
      bgColor: '!bg-whtie',
    },
    {
      id: 3,
      label: 'CO',
      description: 'Chargeoff or Collection',
      bgColor: '!bg-gray-700',
    },
    {
      id: 4,
      label: 'RF',
      description: 'Repossession or Foreclosure',
      bgColor: '!bg-gray-700',
    },
    {
      id: 5,
      label: 'PP',
      description: 'Payment Plan',
      bgColor: '!bg-gray-700',
    },
    {
      id: 6,
      label: 'VS',
      description: 'Voluntary Surrender',
      bgColor: '!bg-gray-700',
    },
  ],
};

export const chatDatas = [
  {
    id: 1,
    title: 'How does my credit score align with the national average',
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 2,
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 3,
    title: 'How does my credit score align with the national average',
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 4,
    title:
      'What patterns in my credit history could be signaling red flags to lenders?',
    updatedAt: new Date('2024-04-30'),
  },
  {
    id: 5,
    title: 'How does my credit score align with the national average',
    updatedAt: new Date('2024-04-29'),
  },
  {
    id: 6,
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    updatedAt: new Date('2024-04-10'),
  },
  {
    id: 7,
    title: 'How does my credit score align with the national average',
    updatedAt: new Date('2024-04-26'),
  },
  {
    id: 8,
    title:
      'What patterns in my credit history could be signaling red flags to lenders?',
    updatedAt: new Date('2024-04-26'),
  },
  {
    id: 9,
    title: 'How does my credit score align with the national average',
    updatedAt: new Date('2024-04-27'),
  },
  {
    id: 10,
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    updatedAt: new Date('2024-04-14'),
  },
];

export const chatHistoryDatas = [
  {
    id: 1,
    createdDate: new Date('2024-05-01'),
    title:
      'How does my credit score align with the national average, and what steps can improve my standing?',
    history: [
      [
        {
          sender: 'you',
          text: 'How does my credit score align with the national average, and what steps can improve my standing?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 2,
    createdDate: new Date('2024-05-01'),
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    history: [
      [
        {
          sender: 'you',
          text: 'Which items on my credit report should I prioritize for dispute or correction?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 3,
    createdDate: new Date('2024-05-01'),
    title:
      'How does my credit score align with the national average, and what steps can improve my standing?',
    history: [
      [
        {
          sender: 'you',
          text: 'How does my credit score align with the national average, and what steps can improve my standing?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 4,
    createdDate: new Date('2024-04-30'),
    title:
      'What patterns in my credit history could be signaling red flags to lenders?',
    history: [
      [
        {
          sender: 'you',
          text: 'What patterns in my credit history could be signaling red flags to lenders?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 5,
    createdDate: new Date('2024-04-29'),
    title:
      'How does my credit score align with the national average, and what steps can improve my standing?',
    history: [
      [
        {
          sender: 'you',
          text: 'How does my credit score align with the national average, and what steps can improve my standing?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 6,
    createdDate: new Date('2024-04-10'),
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    history: [
      [
        {
          sender: 'you',
          text: 'Which items on my credit report should I prioritize for dispute or correction?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 7,
    createdDate: new Date('2024-04-26'),
    title:
      'How does my credit score align with the national average, and what steps can improve my standing?',
    history: [
      [
        {
          sender: 'you',
          text: 'How does my credit score align with the national average, and what steps can improve my standing?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 8,
    createdDate: new Date('2024-04-26'),
    title:
      'What patterns in my credit history could be signaling red flags to lenders?',
    history: [
      [
        {
          sender: 'you',
          text: 'What patterns in my credit history could be signaling red flags to lenders?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 9,
    createdDate: new Date('2024-04-27'),
    title:
      'How does my credit score align with the national average, and what steps can improve my standing?',
    history: [
      [
        {
          sender: 'you',
          text: 'How does my credit score align with the national average, and what steps can improve my standing?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
  {
    id: 10,
    createdDate: new Date('2024-04-14'),
    title:
      'Which items on my credit report should I prioritize for dispute or correction?',
    history: [
      [
        {
          sender: 'you',
          text: 'Which items on my credit report should I prioritize for dispute or correction?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: 'Hello! Thank you for reaching out. I see that your current credit score is 680. With that information, I can definitely assist you in understanding how your credit score aligns with the national average and what steps you can take to improve your standing.',
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
      [
        {
          sender: 'you',
          text: 'Great, thanks for having that information. So, how does my credit score compare to the national average, and what can I do to improve it?',
          createdAt: '18:55',
        },
        {
          sender: 'aibot',
          text: `With a credit score of 680, you're slightly below the national average, which typically ranges from 700 to 720. To improve your standing, you can focus on making timely payments, keeping credit card balances low, diversifying your credit mix, and monitoring your credit report for errors.`,
          createdAt: '18:55',
        },
      ],
    ],
  },
];

export const protectionTitles = [
  {
    title: 'Select all that apply to you',
    description: 'Help us better understand your goals with your membership',
    status: 1,
  },
  {
    title: 'Do you have family members that need protection?',
    description:
      'Please select your family dynamic below. This will help us customize a plan that best suits your needs.',
    status: 1,
  },
  {
    title: 'Protect and Monitor Your Identity',
    description: 'Monitoring Your Data in Real Time',
    status: 2,
  },
  {
    title: 'Action Plan',
    description:
      'Select the checkbox next to the actions you would like to act upon now.',
    status: 3,
  },
];

export const stepFirst1 = [
  {
    icon: ICONS.protectionGoal1,
    title: 'My identity was stolen',
    value: 'identity-stolen',
  },
  {
    icon: ICONS.protectionGoal2,
    title: 'I want to protect my identity',
    value: 'protect-identity',
  },
  {
    icon: ICONS.protectionGoal3,
    title: 'I want to see my credit scores',
    value: 'see-credit-scores',
  },
  {
    icon: ICONS.protectionGoal4,
    title: 'I want to get out of debt',
    value: 'get-out-of-debt',
  },
  {
    icon: ICONS.protectionGoal5,
    title: 'I was recently denied credit',
    value: 'recently-denied-credit',
  },
  {
    icon: ICONS.protectionGoal6,
    title: 'I want to improve my credit score',
    value: 'improve-credit-score',
  },
  {
    icon: ICONS.protectionGoal7,
    title: 'I am buying a car',
    value: 'buying-car',
  },
  {
    icon: ICONS.protectionGoal8,
    title: 'I am buying a house',
    value: 'buying-house',
  },
  {
    icon: ICONS.protectionGoal9,
    title: 'I was referred',
    value: 'referred',
  },
];

export const stepFirst2 = [
  {
    title: 'Partner/Spouse',
    value: 'partner',
  },
  {
    title: 'Partner/Spouse and Children',
    value: 'partner-and-children',
  },
  {
    title: 'Children',
    value: 'children',
  },
  {
    title: 'No Additional Members at this time',
    value: 'no-additional-members',
  },
];

export const stepSecond1 = [
  {
    title: `Dark Web & Internet Monitoring`,
    description: `We scour the internet for instances where your personal information may be compromised.`,
    value: 'dark-web-and-internet-monitoring',
    addBtnTitle: 'Add New Items',
    onAddBtn: DetailTabList.dark,
  },
  {
    title: `File Sharing Networks`,
    description: `File sharing networks can be used by identity thieves to share or sell files of identities while remaining anonymous.`,
    value: 'file-sharing-networks',
  },
  {
    title: `Social Security Number`,
    description: `Monitors all names, aliases and addresses associated with your credit file. This includes any new, unverified information that might not be included in your credit report, but might indicate potential fraud.`,
    value: 'social-security-number',
  },
  {
    title: `Criminal Records`,
    description: `We monitor court records and law enforcement databases across the country and internationally for evidence of crimes committed in your name. Identity thieves may use stolen identities in an attempt to avoid prosecution.`,
    value: 'criminal-records',
  },
  {
    title: `Synthetic ID Theft`,
    description: `We track your Social Security number for evidence of synthetic ID theft that occures when your SSN is used with someone else's name or address.`,
    value: 'synthetic-id-heft',
  },
  {
    title: `Applications`,
    description: `We monitor in real-time for attempts to use your Social Security number in association with an application or ID authentication.`,
    value: 'applications',
  },
  {
    title: `Change of Address`,
    description: `We monitor the National Change of Address (NCOA) database at the U.S. Postal Service. Changing a consumer’s address to hijack mail is a common step in identity theft.`,
    value: 'change-of-address',
  },
  {
    title: `Enhanced Application`,
    description: `Enhanced application monitoring brings you added protection with monitoring and alerts for financial events.`,
    value: 'enhanced-application',
  },
];

export const stepSecond1Dark = [
  {
    title: `Phone Number`,
    hideCheckIcon: true,
    dataField: 'phoneNumbers',
    formData: {
      validation: {
        regex: /^\+[0-9]+$/,
        error: 'Phone number must be in format +X XXX XXX XXX',
      },
      placeholder: '+X XXX XXX XXX',
      maxRecords: 10,
    },
  },
  {
    title: `Email`,
    hideCheckIcon: true,
    dataField: 'emails',
    formData: {
      validation: {
        // eslint-disable-next-line no-useless-escape
        regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        error: 'Invalid email',
      },
    },
  },
  {
    title: `Medical ID`,
    hideCheckIcon: true,
    dataField: 'medicalIds',
  },
  {
    title: `Bank Account`,
    hideCheckIcon: true,
    dataField: 'bankAccounts',
  },
  {
    title: `Driver’s License`,
    hideCheckIcon: true,
    dataField: 'drivingLicences',
  },
  {
    title: `Passport`,
    hideCheckIcon: true,
    dataField: 'passports',
  },
];

export const stepSecond2 = [
  {
    title: `Insurance`,
    detail: '$1 Million',
    description: `Identity theft insurance coverage offers you protection against one of the fastest growing crimes and gives you peace of mind knowing you're covered in the event unauthorized funds are transfered from an account in your name.`,
    value: 'insurance',
  },
  {
    title: `Fraud Restoration`,
    detail: 'Premium',
    description: `Restoring your identity after an identity theft event can be a long and frustrating process. Our fraud restoration specialists provide the support you need to restore your identity and credit to get your financial future back on track.`,
    value: 'fraud-restoration',
  },
  {
    title: `Family Protection`,
    description: `If your family member becomes the victim of identity theft, we are here to assist them with identity theft insurance and identity restoration. Add Family Members`,
    addBtnTitle: 'Add Family Members',
    onAddBtn: DetailTabList.familyProtection,
    dataField: 'family',
    value: 'family-protection',
  },
];

export const stepSecond3 = [
  {
    title: `Bitdefender Total Security`,
    description: `Activate essential real-time protection against all viruses and ransomware, plus help prevent phishing and online fraud while you shop and browse.`,
    value: 'bitdefender-total-security',
  },
  {
    title: `Social Security Number`,
    description: `Monitors all names, aliases and addresses associated with your credit file. This includes any new, unverified information that might not be included in your credit report, but might indicate potential fraud.`,
    value: 'social-security-number',
  },
];

export const stepThird = [
  {
    icon: ICONS.protectionGoal5,
    title: `Upload Social Security card`,
    value: `social-security-card`,
  },
  {
    icon: ICONS.protectionGoal5,
    title: `Upload photo ID`,
    value: `photo-id`,
  },
  {
    icon: ICONS.protectionGoal5,
    title: `Proof of Address`,
    description: `Utility bill / Mobile Bill / Vehicle Registration/ 1st Page of Bank Statement`,
    value: `proof-of-address`,
  },
];

export const howWorksData = [
  {
    id: 1,
    title: 'Select Your Plan',
    content: 'Pick the plan tailored to your credit oversight goals.',
  },
  {
    id: 2,
    title: 'Card Pre-Authorization',
    content:
      'Enter your credit/debit card details securely using Stripe for a worry-free hold with no initial charge.',
  },
  {
    id: 3,
    title: 'Equifax Access During Trial',
    content:
      'Enjoy full access to your Equifax Credit Report and all plan features immediately.',
  },
];

export const mostResentNotifications = [
  {
    id: '1',
    description: 'The credit report update is now ready',
    type: 'report',
    isUnRead: false,
  },
  {
    id: '2',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '3',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
  {
    id: '4',
    description: 'The credit report update is now ready',
    type: 'report',
    isUnRead: false,
  },
  {
    id: '5',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '6',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
];
export const EarilerNotifications = [
  {
    id: '1',
    description: 'Your credit score is up 10 points',
    type: 'score',
    isUnRead: true,
  },
  {
    id: '2',
    description: 'The credit report update is now ready',
    type: 'report',
    isUnRead: false,
  },
  {
    id: '3',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '4',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
  {
    id: '5',
    description: 'Your credit score is up 10 points',
    type: 'score',
    isUnRead: true,
  },
  {
    id: '6',
    description: 'The credit report update is now ready',
    type: 'report',
    isUnRead: false,
  },
  {
    id: '7',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '8',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
  {
    id: '9',
    description: 'Your credit score is up 10 points',
    type: 'score',
    isUnRead: true,
  },
  {
    id: '10',
    description: 'The credit report update is now ready',
    type: 'report',
    isUnRead: false,
  },
  {
    id: '11',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '12',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
  {
    id: '13',
    description: 'Your credit score is up 10 points',
    type: 'score',
    isUnRead: true,
  },
  {
    id: '14',
    description: 'Credit dispute successfully resolved',
    type: 'dispute_resolved',
    isUnRead: false,
  },
  {
    id: '15',
    description: 'Your credit score is up 5 points',
    type: 'score',
    isUnRead: false,
  },
  {
    id: '16',
    description: 'Your credit score is up 10 points',
    type: 'score',
    isUnRead: true,
  },
];

export const IdentityTheftTypes = [
  {
    id: 1,
    icon: ICONS.creditCardTimes,
    title: 'Financial Identity Theft',
    content: 'Unauthorized transactions or accounts opened in your name',
  },
  {
    id: 2,
    title: 'Medical Identity Theft',
    icon: ICONS.clipboardHeart,
    content: 'Misuse of your identity to obtain medical services or drugs',
  },
  {
    id: 3,
    title: 'Criminal Identity Theft',
    icon: ICONS.shieldCheck,
    content: 'Crimes committed under your name by another individual',
  },
];

export const RecoverySteps = [
  {
    id: 1,
    title: '1. Immediate Credit Freeze',
    content: 'Immediately freeze your credit to prevent new account openings.',
    icon: ICONS.snow,
  },
  {
    id: 2,
    title: '2. Fraud Alerts',
    content:
      'Our AI system automatically adds fraud alert requests to your disputes, enhancing your protection.',
    icon: ICONS.bellOn,
  },
  {
    id: 3,
    title: '3. FTC Report',
    content:
      'Essential to file with the FTC, supported by our guidelines for accuracy.',
    icon: ICONS.fileTextStar,
  },
  {
    id: 4,
    title: '4. Law Enforcement (Optional)',
    content:
      'An additional step for legal documentation, based on individual circumstances.',
    icon: ICONS.police,
  },
  {
    id: 5,
    title: '5. Dispute with Precision',
    content:
      'Beyond generic disputes, our AI leverages FCRA expertise for professional, effective resolutions.',
    icon: ICONS.target,
  },
  {
    id: 6,
    title: '6. Digital Security',
    content:
      'Update security measures for your digital presence, safeguarding against future threats.',
    icon: ICONS.shieldStar,
  },
];

export const FTCReportItems = [
  {
    id: 1,
    icon: ICONS.fileTextEdit,
    title: 'FTC Report Filing',
    content:
      'Guided support to accurately file your FTC Identity Theft Report.',
  },
  {
    id: 2,
    title: 'AI Integration',
    icon: ICONS.cpuIcon,
    content:
      'AIIDPRO seamlessly incorporates your FTC report details into your recovery plan.',
  },
  {
    id: 3,
    title: 'Enhanced Dispute Efficiency',
    icon: ICONS.acitivityNotiCircle,
    content:
      'Leveraging your FTC report to strengthen your disputes with credit bureaus.',
  },
  {
    id: 4,
    title: 'Synergistic Recovery',
    icon: ICONS.linkAlt,
    content:
      'A unified approach that combines your initiative with AIIDPRO’stechnology for impactful results.',
  },
];

export const ClearCreditItems = [
  {
    id: 1,
    title: 'Identify & Report',
    content: 'Quickly identify and report inaccuracies or fraud.',
  },
  {
    id: 2,
    title: 'Custom Dispute Letters',
    icon: ICONS.cpuIcon,
    content: 'AI-generated, attorney-grade disputes tailored for you.',
  },
  {
    id: 3,
    title: 'Guided Submission',
    icon: ICONS.acitivityNotiCircle,
    content: 'Step-by-step mailing instructions for precision and compliance',
  },
  {
    id: 4,
    title: 'Credit Report Analysis',
    icon: ICONS.linkAlt,
    content: 'Post-dispute, we assess credit changes, spotlighting deletions.',
  },
  {
    id: 5,
    title: 'Assertive Action',
    icon: ICONS.acitivityNotiCircle,
    content: 'Escalate unresolved items with stronger FCRA-backed disputes.',
  },
  {
    id: 6,
    title: 'Continuous Monitoring',
    icon: ICONS.linkAlt,
    content: 'Stay updated on dispute status and credit changes.',
  },
];

export const SafeguardItems = [
  {
    id: 1,
    icon: ICONS.chartBarSquare,
    title: 'Regular Credit Monitoring',
    content: 'Keep a close watch on your credit reports for anydiscrepancies.',
  },
  {
    id: 2,
    title: 'Strong Password Practices',
    icon: ICONS.lockViewfinder,
    content: 'Use complex, unique passwords for different accounts.',
  },
  {
    id: 3,
    title: 'Two-Factor Authentication',
    icon: ICONS.keyIcon,
    content: 'Enhance security on digital accounts where available.',
  },
  {
    id: 4,
    title: 'Secure Connections',
    icon: ICONS.wifi,
    content: 'Avoid public Wi-Fi for financial transactions; consider VPN use.',
  },
  {
    id: 5,
    title: 'Phishing Awareness',
    icon: ICONS.cursorClick,
    content:
      'Stay informed about common phishing tactics and think before clicking.',
  },
  {
    id: 6,
    title: 'Software Updates',
    icon: ICONS.cloudCheck,
    content:
      'Regularly update your security software to protect against new threats.',
  },
];

export const IdentityFaqs = [
  {
    id: 1,
    title: 'How does AIIDPRO assist in identity theft recovery?',
    content: `AIIDPRO uses AI driven tools and FCRA expertise to guide your recovery process, from disputing
    inaccuracies to enhancing
    your digital security.`,
  },
  {
    id: 2,
    title: 'What steps can I take to protect myself in the future?',
    content:
      'Engage in regular credit monitoring, utilize strong passwords, enable two-factor authentication, and stay informed about phishing scams.',
  },
  {
    id: 3,
    title: 'Can AIIDPRO help with all types of identity theft?',
    content: `Yes, our platform is designed to address various forms of identity theft, providing tailored support for each user's unique
    situation.`,
  },
];

export const DisputeFaqs = [
  {
    id: 1,
    title: 'How does AIIDPRO ensure the accuracy of dispute documents?',
    content: `AIIDPRO uses AI driven tools and FCRA expertise to guide your recovery process, from disputing
    inaccuracies to enhancing
    your digital security.`,
    subContent: [
      'Ensuring Accuracy: Discover how our AI meticulously vets each document against legalstandards.',
      'Process Duration: Gain perspective on how quickly you can expect results.',
      'Resolution Timeline: Understand the factors that shape the dispute resolution timeline.',
      'Dispute Scope: Learn how our platform adeptly handles a spectrum of credit reportinaccuracies',
    ],
  },
  {
    id: 2,
    title: 'What kind of support can I expect during the dispute process?',
    content:
      'Learn about our comprehensive support system, from automated guidance to personalized advice.',
  },
];

export const NavigateDispute = [
  {
    id: 1,
    title: 'Leverage Legal Expertise',
    content: 'Harness the strength of legal statutes in your favor.',
    icon: ICONS.hBriefcaseCheck,
  },
  {
    id: 2,
    title: 'Generate Attorney-Grade Documents',
    content: 'Tailor powerful, legally robust letters for yourdisputes',
    icon: ICONS.hFileTextCheck,
  },
  {
    id: 3,
    title: 'Navigate With Ease',
    content:
      'A guided, step-by-step submission process, supported by intuitivetech.',
    icon: ICONS.hCompass,
  },
  {
    id: 4,
    title: 'Stay Informed',
    content: 'Continuous updates keep you apprised of your dispute status.',
    icon: ICONS.hBellNotification,
  },
];

export const SelfCredits = [
  {
    id: 1,
    title: 'Incorrect Personal Information',
    icon: ICONS.userShieldIcon,
    content: 'Protect the accuracy of your identity',
  },
  {
    id: 2,
    icon: ICONS.receiptListAlt,
    title: 'Unrecognized Account',
    content: 'Dispute unfamiliar account listings',
  },
  {
    id: 3,
    icon: ICONS.userCheckBottom,
    title: 'Incorrect Account Status',
    content: 'Correct misreported account statuses',
  },
  {
    id: 4,
    icon: ICONS.fileTextCheck,
    title: 'Outdated Information',
    content: 'Remove outdated or irrelevant account details',
  },
  {
    id: 5,
    icon: ICONS.cloudTimes,
    title: 'Unauthorized Inquiry',
    content: 'Contest inquiries made without your permission',
  },
  {
    id: 6,
    icon: ICONS.moneyBillCheck,
    title: 'Zero Balance Errors',
    content: 'Address discrepancies in resolved accounts',
  },
  {
    id: 7,
    icon: ICONS.moneyBillSend,
    title: 'Inaccurate Late Reports',
    content: 'Challenge inaccurately reported late payments',
  },
  {
    id: 8,
    icon: ICONS.userViewfinder,
    title: 'Mistaken Identity',
    content: 'Clarify cases of mistaken identity',
  },
  {
    id: 9,
    icon: ICONS.usersSlash,
    title: 'Duplicate Account',
    content: 'Request removal of redundant account entries',
  },
  {
    id: 10,
    icon: ICONS.wallet,
    title: 'Incorrect Balance Reported',
    content: 'Correct errors in balance reporting',
  },
  {
    id: 11,
    icon: ICONS.handHoldingDollarCircle,
    title: 'Incorrect Creditor Listed',
    content: 'Ensure creditor information is accurate',
  },
  {
    id: 12,
    icon: ICONS.userStar,
    title: 'Account Validation',
    content: 'Demand proof of account legitimacy',
  },
  {
    id: 13,
    icon: ICONS.creditCardEdit,
    title: 'Inaccurate Account Details',
    content: 'Amend incorrect account information',
  },
  {
    id: 14,
    icon: ICONS.invoice,
    title: 'Inaccurate Payment History',
    content: 'Update misreported payment history',
  },
  {
    id: 15,
    icon: ICONS.fileTimes,
    title: 'Incorrect Public Records',
    content:
      'Address errors in public record information on your credit report.',
  },
  {
    id: 16,
    icon: ICONS.puzzle,
    title: 'Custom Dispute',
    content:
      'Tailor a dispute for unique inaccuracies not categorized elsewhere.',
  },
];

export const CraftPrecisions = [
  {
    id: 1,
    title: 'Simplified Selection',
    content:
      'Begin with an intuitive selection of your dispute reasons, directly pinpointing credit report inaccuracies.',
    icon: IMAGES.craft1,
  },
  {
    id: 2,
    title: 'AI-Enhanced Legal Analysis',
    content: `
    Leverage AI to analyze your case, automatically suggesting the most powerful legal arguments under the FCRA.`,
    icon: IMAGES.craft2,
  },
  {
    id: 3,
    title: 'Attorney-Grade Document Generation',
    content:
      'Effortlessly generate disputes with the sophistication of legal expertise, customized to your unique situation.',
    icon: IMAGES.craft3,
  },
  {
    id: 4,
    title: 'Intuitive Review and Customization',
    content: `Easily adjust and refine your letters, ensuring they perfectly represent your dispute case.`,
    icon: IMAGES.craft4,
  },
  {
    id: 5,
    title: 'Professional Submission Guidance',
    content:
      'Navigate the bureau submission process with confidence, backed by step-by-step guidance and support.',
    icon: IMAGES.craft5,
  },
  {
    id: 6,
    title: 'Progress Tracking',
    content:
      'Stay informed with updates, watching your dispute move towards resolution.',
    icon: IMAGES.craft6,
  },
];

export const RealResultData = [
  {
    id: 1,
    sender: 'Ramon V',
    age: '50',
    star: 5,
    avatar: IMAGES.avatar4,
    content: `Man, retirement planning was giving me headaches. But AIIDPRO? It's a game-changer. The AI Advisor's like your personal finance guru, but cooler. It dove into my credit details, told me how to fix a few things, and gave me tips on saving for retirement. It's not just some app spitting out generic advice–it's personalized, you know? Now, I'm feeling way more relaxed about my retirement plans.`,
  },
  {
    id: 2,
    sender: 'Tamika W',
    age: '39',
    star: 5,
    avatar: IMAGES.avatar5,
    content: `Buying a house seemed like a distant dream. But then I got AIIDPRO. It's like talking to a wise friend who's got your back. The AI Advisor checked out my credit, explained what's what, and showed me how to get my finances in shape for a mortgage.It's real talk, no jargon. I'm actually making moves towards buying my dream home, all thanks to AIIDPRO.`,
  },
  {
    id: 3,
    sender: 'Derek H',
    age: '27',
    star: 5,
    avatar: IMAGES.avatar6,
    content: `Okay, so I was a bit clueless about my finances, right? Enter AIIDPRO. ThisAI Advisor is something else–it's like chatting with a buddy who knows all about money stuff. It peeked at my credit report, gave me the lowdown on what's up with my score, and dished out some solid advice on boosting it. And when I mentioned wanting a new car, bam! It had all these smart tips. Feels like I've got my own financial sidekick.`,
  },
  {
    id: 4,
    sender: 'Kevin L',
    age: '36',
    star: 5,
    avatar: IMAGES.avatar7,
    content: `I found this weird charge on my report and had no idea what to do. Then I tried AIIDPRO’s dispute thing. It was surprisingly easy–like, a few clicks and it was handling it for me. Didn't expect it to be so quick or smooth. It's like having a bulldog on your side, fighting those credit report errors. Seriously, it's a no-brainer if you're dealing with credit report issues.`,
  },
  {
    id: 5,
    sender: 'Samantha P',
    age: '31',
    star: 5,
    avatar: IMAGES.avatar8,
    content: `So, I check my credit report and bam, there's this mistake. I'm freaking out, right? But then I use AIIDPRO’s automated dispute system. It's like magic–simple, fast, and it actually works. The system took care of the dispute, and my score got fixed up pretty quick. It was like having my own personal credit guru sorting out the mess. Super impressed with how it all turned out.`,
  },
  {
    id: 6,
    sender: 'RicardoJ',
    age: '28',
    star: 5,
    avatar: IMAGES.avatar9,
    content: `Never thought I'd have to dispute a credit error, but there I was. AIIDPRO’s automated system was a lifesaver. It guided me through everything, and before I knew it, the dispute was sorted. The whole process was way easier than I expected. It's like having a financial expert in your pocket, ready to jump in and fix things up whenever you need it.`,
  },
];

export const creditMonitoringSignals = [
  'New addresses',
  'New credit inquiries',
  'New accounts opened in your name',
  'Late payments',
  'Improvements to your file',
  'Bankruptcies',
  'New employers',
  'New public records',
];

export const IdentityMonitoringSignals = [
  {
    id: 1,
    title: 'Applications using your SSN',
    children: [
      'New cell phone applications',
      'New utility accounts in your name',
      'New bank accounts',
      'Attempts to authenticate an identity using your SSN',
    ],
  },
  {
    id: 2,
    title: 'Changes of address reported to the USPS',
  },
  {
    id: 3,
    title: 'Your personal information exposed on the Internet or Dark Web',
  },
  {
    id: 4,
    title: 'Your SSN used with another name or address',
  },
  {
    id: 5,
    title: 'Criminal records that match your name or SSN',
  },
];

export const windowsProtectionData = {
  id: 0,
  option: 'Protection',
  icon: ICONS.osShieldCheck,
  title: `Bitdefender's unbeatable multi-layered protection keeps your devices safe from all new and existing e-threats.`,
  optionItems: [
    {
      subTitle: 'Complete Real-Time Data Protection',
      subContent:
        'Absolute power in the most efficient anti-malware solution available today. Bitdefender Total Security works against all e-threats, from viruses, worms and Trojans, to ransomware, zero-day exploits, rootkits and spyware. Your data and privacy are safe.',
    },
    {
      subTitle: 'Network Threat Prevention',
      subContent:
        'Bitdefender Total Security stops attacks before they even begin. The new cyber threat intelligence technologies included can analyze and identify suspicious network-level activities, and block sophisticated exploits, malware- and botnet-related URLs, and brute force attacks.',
    },
    {
      subTitle: 'Advanced Threat Defense',
      subContent:
        'Bitdefender Total Security uses a technique called behavioral detection to closely monitor active apps. The moment it detects anything suspicious, it takes instant action to prevent infections.',
    },
    {
      subTitle: 'Multi-Layer Ransomware Protection',
      subContent:
        'Bitdefender’s multi-layered approach against ransomware includes a data-protection layer that safeguards your documents, pictures, videos and music against all kinds of ransomware attacks. It works with the Advanced Threat Defense module to protect your most important files from encryption by ransomware.',
    },
    {
      subTitle: 'Vulnerability Assessment',
      subContent:
        'Scan for security holes and vulnerabilities with just one click. Bitdefender checks your PC for outdated and vulnerable software, missing Windows security patches and potentially unsafe system settings, then indicates the best fix.',
    },
    {
      subTitle: 'Web Attack Prevention',
      subContent:
        'Our web-filtering technology ensures that you never land on a harmful website. Find out whether your search results are safe to access before you actually click on a link. Bitdefender Total Security also blocks all known infected links.',
    },
    {
      subTitle: 'Anti-Phishing',
      subContent:
        'Online scams are on the rise, but our advanced anti-phishing protection easily keeps you out of danger. Bitdefender Total Security sniffs and blocks websites that masquerade as trustworthy in order to steal financial data such as passwords or credit card numbers.',
    },
    {
      subTitle: 'Anti-Fraud',
      subContent:
        'Our advanced filtering system warns you whenever you visit websites that may try to scam you.',
    },
    {
      subTitle: 'Antispam',
      subContent:
        'Filters irrelevant messages in your Inbox. It is available for local email clients (Microsoft Outlook, Thunderbird).',
    },
    {
      subTitle: 'Rescue Environment',
      subContent:
        'Some sophisticated malware, like rootkits, need to be removed before Windows starts. When Bitdefender Total Security detects such threats, it reboots the computer in Rescue Environment for clean-up and restoration',
    },
  ],
};

export const windowsPrivacyData = {
  id: 1,
  option: 'Privacy',
  icon: ICONS.osUserLock,
  title: `Bitdefender complete protection takes care of your online privacy and personal information.`,
  optionItems: [
    {
      subTitle: 'Bitdefender Premium VPN',
      subContent:
        'With Bitdefender Premium VPN, you can stop worrying about privacy on the web. It protects your online presence by encrypting all Internet traffic. Bitdefender Total Security with Premium VPN includes unlimited encrypted traffic for your Windows, Android, macOS and iOS devices.',
    },
    {
      subTitle: 'Anti-tracker',
      subContent:
        'The Anti-tracker extension blocks trackers that collect your data, and it allows you to view and manage this information on each website you visit. It keeps your browsing data private and enhances performance by loading webpages faster.',
    },
    {
      subTitle: 'Microphone Monitor',
      subContent:
        'Regain control over your own devices with Microphone Monitor. Use it and you can see what apps have access to your device’s microphone and when.',
    },
    {
      subTitle: 'Webcam Protection',
      subContent:
        'Protect your privacy and prevent webcam leaks. Webcam Protection notifies you when apps try to access your webcam, and lets you block unauthorized access.',
    },
    {
      subTitle: 'Safe Online Banking',
      subContent:
        'Bank and shop from a unique, dedicated browser that secures your transactions to prevent fraud. Bitdefender Safepay can now also automatically fill out credit card details in billing fields.',
    },
    {
      subTitle: 'Parental Control',
      subContent:
        'Parental Control offers digital help to parents and extra online safety to children. Filter out inappropriate content and limit screen time. Log in remotely to Bitdefender Central to monitor your kids’ online activities.',
      subContentDescription:
        '*Parental Control is also available on macOS, iOS and Android with a different feature set depending on each platform',
    },
    {
      subTitle: 'Privacy Firewall',
      subContent:
        'With Bitdefender Total Security, you get a powerful layer of network protection, so your personal information stays safe from hackers and data snoops.',
    },
    {
      subTitle: 'Anti-Theft',
      subContent:
        'Bitdefender Total Security packs effective anti-loss and anti-theft tools for your Windows laptop or tablet, remotely accessible from anywhere in the world via your Bitdefender Central account.',
    },
    {
      subTitle: 'Wi-Fi Security Advisor',
      subContent:
        'Assess the security of your Wi-Fi network and router, no matter where you connect',
    },
    {
      subTitle: 'Social Network',
      subContent:
        'Stay safe from malicious links and any online threats your friends unwittingly pass on to you via social networks.',
    },
  ],
};

export const windowsPerformanceData = {
  id: 2,
  option: 'Performance',
  icon: ICONS.osSpeedometer,
  title: `Bitdefender security software reacts instantly to malware without compromising your systems performance.`,
  optionItems: [
    {
      subTitle: 'Autopilot',
      subContent:
        'Absolute power in the most efficient anti-malware solution available today. Bitdefender Total Security works against all e-threats, from viruses, worms and Trojans, to ransomware, zero-day exploits, rootkits and spyware. Your data and privacy are safe.',
    },
    {
      subTitle: 'Bitdefender Photon™',
      subContent:
        'Bitdefender Total Security stops attacks before they even begin. The new cyber threat intelligence technologies included can analyze and identify suspicious network-level activities, and block sophisticated exploits, malware- and botnet-related URLs, and brute force attacks.',
    },
    {
      subTitle: 'Global Protective Network',
      subContent:
        'Bitdefender Total Security uses a technique called behavioral detection to closely monitor active apps. The moment it detects anything suspicious, it takes instant action to prevent infections.',
    },
    {
      subTitle: 'Game, Movie, and Work Profiles',
      subContent:
        'Bitdefender’s multi-layered approach against ransomware includes a data-protection layer that safeguards your documents, pictures, videos and music against all kinds of ransomware attacks. It works with the Advanced Threat Defense module to protect your most important files from encryption by ransomware.',
    },
    {
      subTitle: 'Speed Up Your Devices',
      subContent:
        'Scan for security holes and vulnerabilities with just one click. Bitdefender checks your PC for outdated and vulnerable software, missing Windows security patches and potentially unsafe system settings, then indicates the best fix.',
    },
    {
      subTitle: 'Battery Mode',
      subContent:
        'Our web-filtering technology ensures that you never land on a harmful website. Find out whether your search results are safe to access before you actually click on a link. Bitdefender Total Security also blocks all known infected links.',
    },
  ],
};

export const windowsPremiumVPNData = {
  id: 3,
  option: 'Premium VPN',
  icon: ICONS.osCrownAlt,
  title: `A service that grants you complete online anonymity by encrypting all incoming and outgoing traffic on your PC, Mac or mobile devices.`,
  optionItems: [
    {
      subTitle: 'Surf the web truly incognito',
      subContent:
        'Private browsing is not enough to stay anonymous these days. Your real IP vanishes with Bitdefender Premium VPN so your online activity cannot be linked to you. We believe in protecting your right to privacy, so we keep no traffic logs.',
    },
    {
      subTitle: 'Secure all your traffic on public networks',
      subContent:
        'Public networks like airports, lounges, hotels, restaurants and shopping malls are easy targets for those trying to capture and exploit your traffic. Connect your virtual private network to any of our servers to secure your traffic with military-grade encryption, making it impossible for anyone to access it.',
    },
    {
      subTitle: 'Access geo-restricted content',
      subContent:
        'Governments, universities and even some ISPs from all over the world practice online censorship by blocking access to apps and websites. If this is already part of your daily life, break free from your regional restrictions and explore the true Internet with Bitdefender Premium VPN service.',
    },
    {
      subTitle: 'Bypass the ISP throttling',
      subContent:
        'Pressure on ISP infrastructure is constantly increasing, especially during these times. Not all of them can keep up with the demand and some may choose to cap your bandwidth, depending on the type of traffic that you are doing. This can affect your experience while gaming or streaming your favorite show in HD. With Bitdefender Premium VPN, your traffic is encrypted and no one can track what you are doing online, not even your ISP.',
    },
    {
      subTitle: 'Unlock potentially cheaper travel costs',
      subContent:
        'Many travel portals and airline companies use a dynamic pricing mechanism to tailor their offers, but this sometimes works to your disadvantage. Use Bitdefender Premium VPN and connect to several countries to find the best offer.',
    },
    {
      subTitle: 'Watch your favorite shows when you are far from home',
      subContent:
        'Whether you are on vacation or a business trip, at the end of the day you want to sit down, relax and stream your favorite movie. If it is not available in your current location, you can simply connect to a VPN server in your home country and enjoy the show.',
    },
    {
      subTitle: 'Protection against targeted attacks',
      subContent:
        'A secure VPN service such as Bitdefender Premium VPN is especially useful when you are gaming and your opponent is trying to gain that extra edge by employing unorthodox methods such as DDoS attacks to slow you down.',
    },
  ],
};

export const macProtectionData = {
  id: 4,
  option: 'Protection',
  icon: ICONS.osShieldCheck,
  title: `Bitdefender's unbeatable multi-layered protection keeps your devices safe from all new and existing e-threats.`,
  optionItems: [
    {
      subTitle: 'Safe Files',
      subContent:
        'With Bitdefender Safe Files, you can prevent unauthorized changes to your most important files. Simply add folders to the watch list, and Bitdefender guards the files stored in them against ransomware and other malware. Only applications you explicitly trust can access your Safe Files.',
    },
    {
      subTitle: 'Time Machine Protection',
      subContent:
        'If you use Time Machine to back up your files, you’ll want this extra security layer to stay safe from sophisticated ransomware attacks. Ransomware, an extremely dangerous type of malware, acts by encrypting precious files such as pictures, videos and other documents, rendering them unusable. With this complex feature, Mac users can restore their files without having to pay ransom. Time Machine Protection gives you the edge against any malware that tries to encrypt or destroy your backups.',
    },
    {
      subTitle: 'Adware Blocker',
      subContent:
        'Unsolicited ads popping up in your browser are unpleasant, and even Macs can pick up these intrusive adware infections that divert your focus and slow you down. Bitdefender Total Security detects and removes adware, malicious hijacker programs, unwanted toolbars and other annoying browser add-ons, so you can enjoy your Mac to the max.',
    },
    {
      subTitle: 'Multi-Layer Ransomware Protection',
      subContent:
        'Bitdefender’s multi-layered approach against ransomware includes a data-protection layer that safeguards your documents, pictures, videos and music against all kinds of ransomware attacks. It works with the Advanced Threat Defense module to protect your most important files from encryption by ransomware.',
    },
    {
      subTitle: 'Cross-Platform Malware Detection',
      subContent:
        'Your Mac may be safe from malicious content designed for Windows, but you’ll want to make sure you don’t pick it up and pass it on to PC users. Bitdefender Total Security detects and removes both malware targeting macOS and threats made for Windows, so you know the files you send to others are not compromised.',
    },
    {
      subTitle: 'Traffic Light (Browser extension)',
      subContent:
        'Bitdefender Total Security ensures protection for all your browsing, including your online shopping and banking, and can filter out inappropriate content. With automatic protection on, our artificial intelligence system scans all links before you even click on them, so you never unknowingly open harmful web pages.',
    },
    {
      subTitle: 'Anti-Phishing',
      subContent:
        'Online scams are on the rise, but our advanced anti-phishing protection easily keeps you out of danger. Bitdefender Total Security sniffs and blocks websites that masquerade as trustworthy in order to steal financial data such as passwords or credit card numbers.',
    },
    {
      subTitle: 'Bitdefender Shield',
      subContent:
        'Handles all your security needs so you don’t need to bother with the nitty-gritty. Once switched on, it combines a series of innovative proprietary technologies to automatically detect and remove any threat, with no negative impact on your Mac’s speed and performance. Turn it on and forget about it.',
    },
  ],
};

export const macPrivacyData = {
  id: 5,
  option: 'Privacy',
  icon: ICONS.osUserLock,
  title: `Bitdefender complete protection takes care of your online privacy and personal information.`,
  optionItems: [
    {
      subTitle: 'Bitdefender Premium VPN',
      subContent:
        'With Bitdefender Premium VPN, you can stop worrying about privacy on the web. It protects your online presence by encrypting all Internet traffic. Bitdefender Total Security with Premium VPN includes unlimited encrypted traffic for your Windows, Android, macOS and iOS devices.',
    },
    {
      subTitle: 'Anti-tracker',
      subContent:
        'The Anti-tracker extension blocks trackers that collect your data, and it allows you to view and manage this information on each website you visit. It keeps your browsing data private and enhances performance by loading webpages faster.',
    },
  ],
};

export const macPerformanceData = {
  id: 6,
  option: 'Performance',
  icon: ICONS.osSpeedometer,
  title: `Bitdefender security software reacts instantly to malware without compromising your systems performance.`,
  optionItems: [
    {
      subTitle: 'Autopilot',
      subContent:
        'Bitdefender Autopilot is designed to act as a <Security Advisor> and to give you deeper insights into your security posture. Its smart capabilities mean that it can recommend security actions in the context of your system needs and usage patterns.',
    },
    {
      subTitle: 'Ultra-Fast Scanning',
      subContent:
        'Ironclad protection is great, but it’s even better when it comes with unrivaled speed and performance. Bitdefender Total Security combines accuracy and speed so you get ultra-fast scans and the best detection rate in the industry.',
    },
    {
      subTitle: '24/7 Cloud-Based Guard Duty',
      subContent:
        'Through permanent updates, our Bitdefender security suite is always aware of zero-day attacks. We use amazingly powerful Cloud-based technologies to detect and eliminate e-threats, wherever they come from, to give you instant protection anywhere in the world. As the heavy lifting is done in the Cloud, there’s no drag on your Mac’s resources and your personal information remains safely stored on your computer.',
    },
  ],
};

export const macPremiumVPNData = {
  id: 7,
  option: 'Premium VPN',
  icon: ICONS.osCrownAlt,
  title: `A service that grants you complete online anonymity by encrypting all incoming and outgoing traffic on your PC, Mac or mobile devices.`,
  optionItems: [
    {
      subTitle: 'Surf the web truly incognito',
      subContent:
        'Private browsing is not enough to stay anonymous these days. Your real IP vanishes with Bitdefender Premium VPN so your online activity cannot be linked to you. We believe in protecting your right to privacy, so we keep no traffic logs.',
    },
    {
      subTitle: 'Secure all your traffic on public networks',
      subContent:
        'Public networks like airports, lounges, hotels, restaurants and shopping malls are easy targets for those trying to capture and exploit your traffic. Connect your virtual private network to any of our servers to secure your traffic with military-grade encryption, making it impossible for anyone to access it.',
    },
    {
      subTitle: 'Access geo-restricted content',
      subContent:
        'Governments, universities and even some ISPs from all over the world practice online censorship by blocking access to apps and websites. If this is already part of your daily life, break free from your regional restrictions and explore the true Internet with Bitdefender Premium VPN service.',
    },
    {
      subTitle: 'Bypass the ISP throttling',
      subContent:
        'Pressure on ISP infrastructure is constantly increasing, especially during these times. Not all of them can keep up with the demand and some may choose to cap your bandwidth, depending on the type of traffic that you are doing. This can affect your experience while gaming or streaming your favorite show in HD. With Bitdefender Premium VPN, your traffic is encrypted and no one can track what you are doing online, not even your ISP.',
    },
    {
      subTitle: 'Unlock potentially cheaper travel costs',
      subContent:
        'Many travel portals and airline companies use a dynamic pricing mechanism to tailor their offers, but this sometimes works to your disadvantage. Use Bitdefender Premium VPN and connect to several countries to find the best offer.',
    },
    {
      subTitle: 'Watch your favorite shows when you are far from home',
      subContent:
        'Whether you are on vacation or a business trip, at the end of the day you want to sit down, relax and stream your favorite movie. If it is not available in your current location, you can simply connect to a VPN server in your home country and enjoy the show.',
    },
    {
      subTitle: 'Protection against targeted attacks',
      subContent:
        'A secure VPN service such as Bitdefender Premium VPN is especially useful when you are gaming and your opponent is trying to gain that extra edge by employing unorthodox methods such as DDoS attacks to slow you down.',
    },
  ],
};

export const androidProtectionData = {
  id: 8,
  option: 'Protection',
  icon: ICONS.osShieldCheck,
  title: `Bitdefender's unbeatable multi-layered protection keeps your devices safe from all new and existing e-threats.`,
  optionItems: [
    {
      subTitle: 'On-Demand and On-Install Scan',
      subContent:
        'Scan your Android phone or tablet any time to make sure all your apps are clean. Plus, the antivirus module automatically scans each app once you install it, and immediately lets you know whether it poses any danger.',
    },
    {
      subTitle: 'Web Protection',
      subContent:
        'Browsing the Internet can take you to dangerous places, but Bitdefender Android security is always there to protect you. Our anti-phishing system scans webpages and warns you when you come across fraudulent pages. It filters all traffic, not only your intentional browsing, and offers real-time protection against all online dangers.',
    },
    {
      subTitle: 'WearON',
      subContent:
        'WarON extends mobile security to your smart watch. And if you don’t know where your phone is, use WearON from your Android to activate a sound alert so you can easily find it. Receive an alert when you step too far away from your phone, so you never leave it behind.',
    },
    {
      subTitle: 'Anti-Theft',
      subContent:
        'With Bitdefender Anti-Theft, you can remotely locate, lock, wipe or send a message to your device in case of loss or theft.',
    },
  ],
};

export const androidPrivacyData = {
  id: 9,
  option: 'Privacy',
  icon: ICONS.osUserLock,
  title: `Bitdefender complete protection takes care of your online privacy and personal information.`,
  optionItems: [
    {
      subTitle: 'Bitdefender Premium VPN',
      subContent:
        'With Bitdefender Premium VPN, you can stop worrying about privacy on the web. It protects your online presence by encrypting all Internet traffic. Bitdefender Total Security with Premium VPN includes unlimited encrypted traffic for your Windows, Android, macOS and iOS devices.',
    },
    {
      subTitle: 'App Lock',
      subContent:
        'App Lock protects your most sensitive apps so no one can mess with your settings or private info. Bitdefender Total Security adds an extra layer of protection by giving you the possibility to lock apps with a PIN code. With Smart Unlock, you can set your phone to allow direct access to your protected apps when using a trusted Wi-Fi network.',
    },
    {
      subTitle: 'Account Privacy',
      subContent:
        'Check if your online accounts have been involved in any data breaches. With so many popular websites and apps issuing warnings about database leaks, it’s easy to lose track of your exposed accounts. Account Privacy notifies you when your sensitive data is at risk, and lets you take action depending on its status.',
    },
  ],
};

export const androidPerformanceData = {
  id: 10,
  option: 'Performance',
  icon: ICONS.osSpeedometer,
  title: `Bitdefender security software reacts instantly to malware without compromising your systems performance.`,
  optionItems: [
    {
      subTitle: 'Autopilot',
      subContent:
        'Bitdefender Autopilot is designed to act as a <Security Advisor> and give you deeper insights into your security posture. Its smart capabilities mean that it can recommend security actions in the context of your system needs and usage patterns.',
    },
    {
      subTitle: 'Battery and Performance Saver',
      subContent:
        'We designed Bitdefender Total Security to give you the most effective malware protection, combined with efficient power management. Since most heavy lifting takes place in the cloud, it doesn’t drain your device’s resources, and your battery life remains virtually unaffected.',
    },
    {
      subTitle: 'Fast and Light-Weight',
      subContent:
        'Bitdefender Total Security is amazingly powerful against malware, yet easy on your phone’s resources, so you won’t see any negative impact on performance. On-demand scanning is lightning fast, and the app only adds a second to the reboot time.',
    },
  ],
};

export const androidPremiumVPNData = {
  id: 11,
  option: 'Premium VPN',
  icon: ICONS.osCrownAlt,
  title: `A service that grants you complete online anonymity by encrypting all incoming and outgoing traffic on your PC, Mac or mobile devices.`,
  optionItems: [
    {
      subTitle: 'Surf the web truly incognito',
      subContent:
        'Private browsing is not enough to stay anonymous these days. Your real IP vanishes with Bitdefender Premium VPN so your online activity cannot be linked to you. We believe in protecting your right to privacy, so we keep no traffic logs.',
    },
    {
      subTitle: 'Secure all your traffic on public networks',
      subContent:
        'Public networks like airports, lounges, hotels, restaurants and shopping malls are easy targets for those trying to capture and exploit your traffic. Connect your virtual private network to any of our servers to secure your traffic with military-grade encryption, making it impossible for anyone to access it.',
    },
    {
      subTitle: 'Access geo-restricted content',
      subContent:
        'Governments, universities and even some ISPs from all over the world practice online censorship by blocking access to apps and websites. If this is already part of your daily life, break free from your regional restrictions and explore the true Internet with Bitdefender Premium VPN service.',
    },
    {
      subTitle: 'Bypass the ISP throttling',
      subContent:
        'Pressure on ISP infrastructure is constantly increasing, especially during these times. Not all of them can keep up with the demand and some may choose to cap your bandwidth, depending on the type of traffic that you are doing. This can affect your experience while gaming or streaming your favorite show in HD. With Bitdefender Premium VPN, your traffic is encrypted and no one can track what you are doing online, not even your ISP.',
    },
    {
      subTitle: 'Unlock potentially cheaper travel costs',
      subContent:
        'Many travel portals and airline companies use a dynamic pricing mechanism to tailor their offers, but this sometimes works to your disadvantage. Use Bitdefender Premium VPN and connect to several countries to find the best offer.',
    },
    {
      subTitle: 'Watch your favorite shows when you are far from home',
      subContent:
        'Whether you are on vacation or a business trip, at the end of the day you want to sit down, relax and stream your favorite movie. If it is not available in your current location, you can simply connect to a VPN server in your home country and enjoy the show.',
    },
    {
      subTitle: 'Protection against targeted attacks',
      subContent:
        'A secure VPN service such as Bitdefender Premium VPN is especially useful when you are gaming and your opponent is trying to gain that extra edge by employing unorthodox methods such as DDoS attacks to slow you down.',
    },
  ],
};

export const iosProtectionData = {
  id: 12,
  option: 'Protection',
  icon: ICONS.osShieldCheck,
  title: `Bitdefender's unbeatable multi-layered protection keeps your devices safe from all new and existing e-threats.`,
  optionItems: [
    {
      subTitle: 'Web Protection',
      subContent:
        'Our anti-phishing system scans webpages and warns you when you come across fraudulent pages. Bitdefender Web Protection filters all traffic, not only your intentional browsing, and offers real-time protection against all online dangers.',
    },
  ],
};

export const iosPrivacyData = {
  id: 13,
  option: 'Privacy',
  icon: ICONS.osUserLock,
  title: `Bitdefender complete protection takes care of your online privacy and personal information.`,
  optionItems: [
    {
      subTitle: 'Bitdefender Premium VPN',
      subContent:
        'With Bitdefender Premium VPN, you can stop worrying about privacy on the web. It protects your online presence by encrypting all Internet traffic. Bitdefender Total Security with Premium VPN includes unlimited encrypted traffic for your Windows, Android, macOS and iOS devices.',
    },
    {
      subTitle: 'Account Privacy',
      subContent:
        'Check straight from your iPhone whether your online accounts have been involved in any data breaches. With so many popular websites and apps issuing warnings about database leaks, it’s easy to lose track of your exposed accounts. Account Privacy notifies you when your sensitive data is at risk, and lets you take action depending on its status.',
    },
  ],
};

export const iosPremiumVPNData = {
  id: 14,
  option: 'Premium VPN',
  icon: ICONS.osCrownAlt,
  title: `A service that grants you complete online anonymity by encrypting all incoming and outgoing traffic on your PC, Mac or mobile devices.`,
  optionItems: [
    {
      subTitle: 'Surf the web truly incognito',
      subContent:
        'Private browsing is not enough to stay anonymous these days. Your real IP vanishes with Bitdefender Premium VPN so your online activity cannot be linked to you. We believe in protecting your right to privacy, so we keep no traffic logs.',
    },
    {
      subTitle: 'Secure all your traffic on public networks',
      subContent:
        'Public networks like airports, lounges, hotels, restaurants and shopping malls are easy targets for those trying to capture and exploit your traffic. Connect your virtual private network to any of our servers to secure your traffic with military-grade encryption, making it impossible for anyone to access it.',
    },
    {
      subTitle: 'Access geo-restricted content',
      subContent:
        'Governments, universities and even some ISPs from all over the world practice online censorship by blocking access to apps and websites. If this is already part of your daily life, break free from your regional restrictions and explore the true Internet with Bitdefender Premium VPN service.',
    },
    {
      subTitle: 'Bypass the ISP throttling',
      subContent:
        'Pressure on ISP infrastructure is constantly increasing, especially during these times. Not all of them can keep up with the demand and some may choose to cap your bandwidth, depending on the type of traffic that you are doing. This can affect your experience while gaming or streaming your favorite show in HD. With Bitdefender Premium VPN, your traffic is encrypted and no one can track what you are doing online, not even your ISP.',
    },
    {
      subTitle: 'Unlock potentially cheaper travel costs',
      subContent:
        'Many travel portals and airline companies use a dynamic pricing mechanism to tailor their offers, but this sometimes works to your disadvantage. Use Bitdefender Premium VPN and connect to several countries to find the best offer.',
    },
    {
      subTitle: 'Watch your favorite shows when you are far from home',
      subContent:
        'Whether you are on vacation or a business trip, at the end of the day you want to sit down, relax and stream your favorite movie. If it is not available in your current location, you can simply connect to a VPN server in your home country and enjoy the show.',
    },
    {
      subTitle: 'Protection against targeted attacks',
      subContent:
        'A secure VPN service such as Bitdefender Premium VPN is especially useful when you are gaming and your opponent is trying to gain that extra edge by employing unorthodox methods such as DDoS attacks to slow you down.',
    },
  ],
};
