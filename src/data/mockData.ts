export interface LoanOfficer {
  id: string;
  name: string;
  title: string;
  nmls: string;
  initials: string;
  office: string;
  phoneDisplay: string;
  phoneHref: string;
  smsHref: string;
  email: string;
  specialties: string[];
  bio: string;
  responseTime: string;
}

export interface WholesaleRate {
  id: string;
  program: string;
  rate: number;
  apr: number;
  points: string;
  assumption: string;
  badge: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  detail: string;
  completed: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  category: 'document' | 'status' | 'rate';
  unread: boolean;
  targetRoute?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'advisor' | 'user';
  authorName: string;
  text: string;
  timestamp: string;
  attachmentName?: string;
}

export const loanOfficers: LoanOfficer[] = [
  {
    id: 'mike-basti',
    name: 'Mike Basti',
    title: 'President & Principal Broker',
    nmls: '322904',
    initials: 'MB',
    office: 'Newport Beach HQ',
    phoneDisplay: '(949) 379-5320',
    phoneHref: 'tel:+19493795320',
    smsHref: 'sms:+19493795320',
    email: 'mike@iloanca.com',
    specialties: [
      'HELOCs & Home Equity',
      'Bank Statement',
      'CPA P&L Loans',
      'Asset Depletion',
    ],
    bio: 'Independent California mortgage broker since 2009 specializing in complex self-employed structuring, standalone HELOCs up to 90% CLTV, and wholesale Non-QM solutions.',
    responseTime: 'Typically replies in ~12 mins',
  },
  {
    id: 'ali-nakhjavani',
    name: 'Ali Nakhjavani',
    title: 'Associate Broker',
    nmls: '323791',
    initials: 'AN',
    office: 'Newport Beach & Marina del Rey',
    phoneDisplay: '(949) 379-5320',
    phoneHref: 'tel:+19493795320',
    smsHref: 'sms:+19493795320',
    email: 'ali@iloanca.com',
    specialties: [
      'Rate & Term Refinances',
      'Cash-Out Refinances',
      'Conforming & Jumbo',
      'FHA / VA Purchases',
    ],
    bio: 'Wholesale rate strategist helping California homeowners lower monthly payments, eliminate mortgage insurance, and win 21-day purchase escrows.',
    responseTime: 'Typically replies in ~15 mins',
  },
];

export const sampleWholesaleRates: WholesaleRate[] = [
  {
    id: 'r-30yr',
    program: '30-Yr Fixed Conforming',
    rate: 6.125,
    apr: 6.245,
    points: '0.00 pts',
    assumption: '740+ FICO · 20% Down · CA Primary',
    badge: 'Most Popular',
  },
  {
    id: 'r-15yr',
    program: '15-Yr Fixed Conforming',
    rate: 5.500,
    apr: 5.640,
    points: '0.00 pts',
    assumption: '740+ FICO · 20% Down · CA Primary',
    badge: 'Lowest Interest',
  },
  {
    id: 'r-fha',
    program: '30-Yr Fixed FHA',
    rate: 5.750,
    apr: 6.490,
    points: '0.00 pts',
    assumption: '680+ FICO · 3.5% Down · CA Primary',
    badge: 'Low Down',
  },
  {
    id: 'r-va',
    program: '30-Yr Fixed VA',
    rate: 5.625,
    apr: 5.810,
    points: '0.00 pts',
    assumption: '680+ FICO · 0% Down · $0 PMI',
    badge: 'Veterans',
  },
  {
    id: 'r-jumbo',
    program: '30-Yr Wholesale Jumbo',
    rate: 6.375,
    apr: 6.475,
    points: '0.00 pts',
    assumption: '740+ FICO · 20% Down · $1.5M Loan',
    badge: 'High Value',
  },
  {
    id: 'r-dscr',
    program: '30-Yr DSCR Investor',
    rate: 6.875,
    apr: 7.040,
    points: '0.50 pts',
    assumption: '720+ FICO · 25% Down · 1.20x DSCR',
    badge: 'No Tax Returns',
  },
  {
    id: 'r-heloc',
    program: 'Standalone HELOC',
    rate: 7.990,
    apr: 8.120,
    points: '0.00 pts',
    assumption: 'Prime + 0.49% · Up to 85% CLTV',
    badge: '2nd Lien',
  },
];

export const initialTimeline: TimelineEvent[] = [
  {
    id: 'tl-1',
    date: 'Day 1',
    title: 'Wholesale Rate Quote Generated',
    detail: 'Compared 22 California wholesale lenders for your target scenario.',
    completed: true,
  },
  {
    id: 'tl-2',
    date: 'Day 2',
    title: 'Initial Documents Requested',
    detail: 'ID & 2-month asset checklist unlocked in My Loan portal.',
    completed: true,
  },
  {
    id: 'tl-3',
    date: 'Day 4',
    title: 'Underwritten Pre-Approval Review',
    detail: 'Loan officer reviews uploaded income & asset verification.',
    completed: false,
  },
  {
    id: 'tl-4',
    date: 'Day 12',
    title: 'Rate Lock & Property Appraisal',
    detail: 'Shop 20+ wholesale rate sheets and lock lowest cost option.',
    completed: false,
  },
  {
    id: 'tl-5',
    date: 'Day 21',
    title: 'Closing Disclosure & Funding',
    detail: 'Mobile notary signing and wire funding in ~21 days.',
    completed: false,
  },
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '2 Documents Needed for Pre-Approval',
    body: 'Upload your Government Photo ID and last 2 months of bank statements to unlock your verified Pre-Approval Letter.',
    timestamp: '14m ago',
    category: 'document',
    unread: true,
    targetRoute: 'documents',
  },
  {
    id: 'notif-2',
    title: 'Wholesale 30-Yr Benchmark Dipped -0.125%',
    body: 'Morning rate sheets from our Newport Beach desk show 6.125% (6.245% APR) on conforming scenarios.',
    timestamp: '2h ago',
    category: 'rate',
    unread: true,
    targetRoute: 'rates',
  },
  {
    id: 'notif-3',
    title: 'Mike Basti Assigned to Your File',
    body: 'NMLS #322904 is available via direct call, SMS, or in-app chat to review your scenario.',
    timestamp: 'Yesterday',
    category: 'status',
    unread: false,
    targetRoute: 'contact',
  },
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'advisor',
    authorName: 'Mike Basti · NMLS #322904',
    text: 'Hi there! Welcome to Save Financial (iLoanCA). Are you looking to purchase in California, refinance, or explore a standalone HELOC / Bank Statement loan?',
    timestamp: '9:40 AM',
  },
  {
    id: 'msg-2',
    sender: 'user',
    authorName: 'You',
    text: 'Looking at a self-employed purchase in Orange County around $1.15M with 20% down.',
    timestamp: '9:42 AM',
  },
  {
    id: 'msg-3',
    sender: 'advisor',
    authorName: 'Mike Basti · NMLS #322904',
    text: 'Great fit—Orange County conforms up to $1,283,100! If tax write-offs lower your 1040 income, we can compare 12-month Bank Statement vs. CPA P&L wholesale pricing side-by-side.',
    timestamp: '9:43 AM',
  },
];

