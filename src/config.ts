export interface OfficeLocation {
  id: string;
  name: string;
  badge: string;
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  hours: {
    monFri: string;
    sat: string;
    sun: string;
  };
}

export const config = {
  appName: 'Save Financial',
  tagline: 'iLoanCA — I loan California',
  logoShort: 'SF',
  serviceType: 'Independent California Mortgage Brokerage',
  defaultTheme: 'pacific' as const,
  nmlsCompany: '377740',
  dreCompany: '01875766',
  primaryPhoneDisplay: '(949) 379-5320',
  primaryPhoneHref: 'tel:+19493795320',
  primarySmsHref: 'sms:+19493795320',
  primaryEmail: 'loans@iloanca.com',
  primaryEmailHref: 'mailto:loans@iloanca.com',
  applicationUrl:
    import.meta.env.VITE_APPLICATION_URL ||
    'https://377740.my1003app.com/322904/register',
  nmlsConsumerAccessUrl: 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/377740',
  affiliatedCompany: {
    name: 'Portfolio Home Realty',
    creditRate: 0.01,
    description:
      'Sister real estate brokerage offering up to a 1% closing-cost credit on eligible California purchases.',
  },
  trustStats: {
    googleRating: '4.9',
    reviewCount: '430+',
    selfEmployedClosed: '2,000+',
    foundedYear: '2009',
    countiesServed: '58/58',
    lendersShopped: '20+',
  },
  offices: [
    {
      id: 'newport-beach',
      name: 'Newport Beach HQ',
      badge: 'Headquarters',
      addressLine1: '4000 MacArthur Blvd, Suite 600',
      addressLine2: 'Newport Beach, CA 92660',
      phoneDisplay: '(949) 379-5320',
      phoneHref: 'tel:+19493795320',
      mapsUrl:
        'https://maps.google.com/?q=4000+MacArthur+Blvd+Suite+600+Newport+Beach+CA+92660',
      hours: {
        monFri: '9:00 AM – 5:00 PM PT',
        sat: '10:00 AM – 2:00 PM PT',
        sun: 'Closed',
      },
    },
    {
      id: 'marina-del-rey',
      name: 'Marina del Rey',
      badge: 'LA Coastal Office',
      addressLine1: '13763 Fiji Way, Suite EU2',
      addressLine2: 'Marina del Rey, CA 90292',
      phoneDisplay: '(310) 759-4757',
      phoneHref: 'tel:+13107594757',
      mapsUrl:
        'https://maps.google.com/?q=13763+Fiji+Way+Suite+EU2+Marina+del+Rey+CA+90292',
      hours: {
        monFri: '9:00 AM – 5:00 PM PT',
        sat: '10:00 AM – 2:00 PM PT',
        sun: 'Closed',
      },
    },
  ] satisfies OfficeLocation[],
} as const;
