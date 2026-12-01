export interface GuideArticle {
  id: string;
  title: string;
  category: 'Guides' | 'Insights';
  readTime: string;
  summary: string;
  sections: { heading: string; body: string }[];
  ctaLabel: string;
  ctaRoute: 'quote' | 'programs' | 'calculator' | 'loan-limits';
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  topic: string;
  summary: string;
}

export const guideArticles: GuideArticle[] = [
  {
    id: 'first-time-buyer-ca',
    title: 'California First-Time Homebuyer Blueprint',
    category: 'Guides',
    readTime: '5 min read',
    summary:
      'How to buy in California with 0%–3.5% down using Conventional 3%, FHA, and CalHFA down payment assistance.',
    sections: [
      {
        heading: '1. Know What Counts as "First-Time"',
        body: 'In California and agency guidelines, you qualify as a first-time buyer if you have had no ownership interest in a primary residence during the past 3 years.',
      },
      {
        heading: '2. Compare 3% Conventional vs. 3.5% FHA vs. CalHFA',
        body: 'Strong credit (700+) often favors Conventional 3% down because PMI can cancel later. Scores between 580–680 often save more monthly with wholesale FHA or CalHFA MyHome deferred assistance.',
      },
      {
        heading: '3. Watch California Prop 13 Property Taxes',
        body: 'Budget roughly 1.1%–1.25% of the purchase price annually for property taxes, plus any local Mello-Roos assessments in newer master-planned communities.',
      },
    ],
    ctaLabel: 'Check Your First-Time Options',
    ctaRoute: 'quote',
  },
  {
    id: 'dscr-explained',
    title: 'DSCR Loans Explained for California Investors',
    category: 'Guides',
    readTime: '4 min read',
    summary:
      'Qualify investment properties on rental cashflow rather than personal tax returns, W-2s, or DTI limits.',
    sections: [
      {
        heading: 'The Formula: Gross Rent ÷ PITIA',
        body: 'Lenders divide the property’s monthly market rent (from an executed lease or appraiser Form 1007) by the total monthly housing payment (Principal, Interest, Taxes, Insurance, HOA).',
      },
      {
        heading: 'What Ratio Do You Need?',
        body: 'A DSCR of 1.00+ means rent covers 100% of the payment. Wholesale programs also allow 0.75–0.99 ratios (or No-Ratio) with 20%–25% down.',
      },
      {
        heading: 'Entity Vesting & Portfolio Scale',
        body: 'Unlike Fannie/Freddie loans capped at 10 financed properties, DSCR lets you close directly in an LLC and scale with no hard property count cap.',
      },
    ],
    ctaLabel: 'Run the DSCR Calculator',
    ctaRoute: 'calculator',
  },
  {
    id: 'when-refinance-makes-sense',
    title: 'When Refinancing Actually Makes Sense',
    category: 'Guides',
    readTime: '4 min read',
    summary:
      'Calculate your true break-even month, evaluate PMI removal, and compare cash-out refis against standalone HELOCs.',
    sections: [
      {
        heading: 'The Break-Even Rule',
        body: 'Divide total non-prepaid closing costs by your net monthly savings. If you plan to keep the loan past the break-even month (ideally under 24 months), refinancing creates real net savings.',
      },
      {
        heading: 'Protect a Sub-4% First Mortgage with a HELOC',
        body: 'If you already hold a 2.75%–3.75% first mortgage and need $100K+ for renovations or debt payoff, a standalone HELOC or fixed HELOAN keeps your low first-lien rate untouched.',
      },
    ],
    ctaLabel: 'Compute Refinance Break-Even',
    ctaRoute: 'calculator',
  },
  {
    id: 'self-employed-mortgages',
    title: 'Self-Employed & 1099 Mortgages Without Tax-Return Penalties',
    category: 'Guides',
    readTime: '6 min read',
    summary:
      'How 12/24-month Bank Statement, CPA P&L, and Asset Depletion programs help founders and contractors qualify.',
    sections: [
      {
        heading: 'Why Retail Banks Decline Profitable Founders',
        body: 'Retail banks underwrite strictly off Line 31 / Adjusted Gross Income after depreciation and write-offs. Wholesale Non-QM lenders look at real cashflow.',
      },
      {
        heading: 'Bank Statement vs. CPA P&L',
        body: 'Bank Statement loans average 12 or 24 months of eligible business deposits (typically applying a 50% expense factor or CPA expense letter). CPA P&L loans rely on a signed 12/24-month Profit & Loss statement.',
      },
    ],
    ctaLabel: 'Match Self-Employed Programs',
    ctaRoute: 'programs',
  },
  {
    id: 'pre-approval-vs-pre-qual',
    title: 'Pre-Approval vs. Pre-Qualification: Why Sellers Care',
    category: 'Guides',
    readTime: '3 min read',
    summary:
      'Why a fully verified wholesale pre-approval wins competitive California bidding wars over casual pre-qualification letters.',
    sections: [
      {
        heading: 'Pre-Qualification (Unverified)',
        body: 'Based purely on unverified self-reported numbers. Listing agents treat pre-quals cautiously in multiple-offer California markets.',
      },
      {
        heading: 'Underwritten Pre-Approval (Verified)',
        body: 'Credit, income, and liquid assets are verified upfront by our wholesale team—allowing 14 to 21-day escrow closes that rival all-cash buyers.',
      },
    ],
    ctaLabel: 'Start 2-Minute Pre-Approval',
    ctaRoute: 'quote',
  },
  {
    id: 'insight-wholesale-spread',
    title: 'Why Shopping 20+ Wholesale Lenders Beats Big Retail Banks',
    category: 'Insights',
    readTime: '4 min read',
    summary:
      'Retail banks price in branch overhead and a single rate sheet. Independent brokers compete wholesale desks head-to-head.',
    sections: [
      {
        heading: 'Wholesale vs. Retail Margin',
        body: 'Wholesale lenders do not maintain street-corner branches or bloated retail sales layers, passing institutional pricing directly through licensed independent brokers.',
      },
      {
        heading: 'The $500 Best Price Guarantee',
        body: 'Because we can switch between 20+ wholesale desks on the fly, we back qualifying fixed-rate Conforming, FHA, and VA quotes with our $500 Best Price Guarantee.',
      },
    ],
    ctaLabel: 'View $500 Guarantee Rules',
    ctaRoute: 'quote',
  },
  {
    id: 'insight-ca-limits-2027',
    title: 'Navigating 2027 California Conforming vs. Jumbo Limits',
    category: 'Insights',
    readTime: '3 min read',
    summary:
      'Understanding the $855,400 baseline and $1,283,100 high-cost ceiling across all 58 California counties.',
    sections: [
      {
        heading: 'County-by-County Thresholds',
        body: 'Loans at or below your county FHFA cap qualify for Fannie/Freddie conforming guidelines, while loans $1 above enter Jumbo or piggyback HELOC territory.',
      },
    ],
    ctaLabel: 'Check All 58 CA Counties',
    ctaRoute: 'loan-limits',
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  { term: 'Adjustable-Rate Mortgage (ARM)', definition: 'A mortgage whose interest rate stays fixed for an initial period (e.g., 5 or 7 years) and then adjusts periodically based on an index.' },
  { term: 'Amortization', definition: 'The gradual repayment of loan principal and interest through scheduled monthly payments over the loan term.' },
  { term: 'Annual Percentage Rate (APR)', definition: 'The total yearly cost of borrowing expressed as a percentage, combining the note interest rate with lender fees and discount points.' },
  { term: 'Appraisal', definition: 'An independent licensed valuation of a property’s fair market value required by the lender prior to funding.' },
  { term: 'Asset Depletion', definition: 'A Non-QM underwriting method that converts verified liquid investment and retirement balances into qualifying monthly income.' },
  { term: 'Bank Statement Loan', definition: 'A self-employed mortgage program qualifying borrowers using 12 or 24 months of business or personal bank deposits instead of tax returns.' },
  { term: 'Bridge Loan', definition: 'Short-term financing allowing homeowners to tap departing-home equity to buy their next property before selling.' },
  { term: 'Buydown (2-1 / Temporary)', definition: 'A seller- or lender-funded subsidy lowering the effective interest rate by 2% in Year 1 and 1% in Year 2.' },
  { term: 'CalHFA', definition: 'California Housing Finance Agency offering deferred down payment and closing cost assistance to eligible first-time California buyers.' },
  { term: 'Cap Rate', definition: 'Net Operating Income (NOI) divided by property purchase price—a key metric for evaluating rental property yield.' },
  { term: 'Cash-Out Refinance', definition: 'Replacing an existing mortgage with a larger loan and receiving the difference in cash at closing.' },
  { term: 'Closing Costs', definition: 'Third-party and lender fees due at closing—typically 2%–3% of the loan amount (title, escrow, appraisal, recording, prepaid taxes).' },
  { term: 'Closing Disclosure (CD)', definition: 'The mandatory final 5-page loan summary delivered at least 3 business days before signing closing documents.' },
  { term: 'CLTV (Combined Loan-to-Value)', definition: 'Total of all loans secured by a property (1st mortgage + HELOC/HELOAN) divided by the appraised property value.' },
  { term: 'Conforming Loan', definition: 'A conventional mortgage meeting Fannie Mae and Freddie Mac guidelines and falling within county FHFA loan limits.' },
  { term: 'Debt-to-Income Ratio (DTI)', definition: 'Total monthly debt obligations (housing + auto/student/credit minimums) divided by gross qualifying monthly income.' },
  { term: 'Discount Points', definition: 'Optional upfront fee paid at closing (1 point = 1% of loan amount) to permanently reduce your mortgage interest rate.' },
  { term: 'Down Payment Assistance (DPA)', definition: 'Grants or deferred junior loans helping eligible homebuyers cover down payment and closing costs.' },
  { term: 'DSCR (Debt Service Coverage Ratio)', definition: 'Gross monthly rental income divided by monthly PITIA payment; used by real estate investors to qualify without tax returns.' },
  { term: 'Earnest Money Deposit (EMD)', definition: 'Good-faith deposit placed into escrow (usually 1%–3% in California) once a purchase offer is accepted.' },
  { term: 'Escrow', definition: 'Neutral third-party stakeholder holding funds and documents until all California purchase or refinance contract terms are fulfilled.' },
  { term: 'FHA Loan', definition: 'Federal Housing Administration insured mortgage allowing 3.5% down payment and credit scores starting at 580.' },
  { term: 'Fixed-Rate Mortgage', definition: 'A loan where the interest rate and monthly principal & interest payment remain constant for the entire 15- or 30-year term.' },
  { term: 'Foreign National Loan', definition: 'Financing for non-U.S. citizens purchasing California property without a U.S. Social Security Number or domestic credit score.' },
  { term: 'Hard Money Loan', definition: 'Short-term asset-based private loan used by investors for rapid closings or properties needing heavy rehabilitation.' },
  { term: 'HELOC (Home Equity Line of Credit)', definition: 'A revolving 2nd-lien credit line allowing homeowners to borrow against equity without disturbing a low-rate first mortgage.' },
  { term: 'HELOAN (Home Equity Loan)', definition: 'A fixed-rate lump-sum second mortgage repaid over a set term while keeping the existing first mortgage intact.' },
  { term: 'High-Balance / High-Cost Limit', definition: 'Elevated FHFA conforming loan caps ($1,143,100–$1,283,100) in expensive California coastal counties.' },
  { term: 'Impound / Escrow Account', definition: 'Monthly collection by your lender of 1/12th annual property taxes and homeowners insurance alongside principal and interest.' },
  { term: 'ITIN Loan', definition: 'A residential mortgage for California residents filing taxes with an IRS Individual Taxpayer Identification Number.' },
  { term: 'Jumbo Loan', definition: 'A mortgage exceeding the county’s FHFA conforming limit, underwritten to private institutional standards.' },
  { term: 'Loan Estimate (LE)', definition: 'Standardized 3-page federal disclosure issued within 3 business days of application detailing rate, APR, payment, and itemized closing costs.' },
  { term: 'Loan-to-Value (LTV)', definition: 'Loan principal divided by the lesser of purchase price or appraised value, expressed as a percentage.' },
  { term: 'Mello-Roos', definition: 'A California Community Facilities District special tax levied on certain newer neighborhoods to fund local schools and infrastructure.' },
  { term: 'Mortgage Broker', definition: 'Licensed independent intermediary (like Save Financial, NMLS #377740) shopping 20+ wholesale lenders for the borrower.' },
  { term: 'Non-QM (Non-Qualified Mortgage)', definition: 'Flexible mortgage programs—including Bank Statement, P&L, DSCR, and Asset Depletion—designed for non-W-2 borrowers.' },
  { term: 'P&L Loan', definition: 'A self-employed mortgage qualified with a 12- or 24-month Profit & Loss statement signed by a licensed CPA or tax preparer.' },
  { term: 'PITIA', definition: 'Principal, Interest, Property Taxes, Homeowners Insurance, and HOA/Association dues combined.' },
  { term: 'PMI (Private Mortgage Insurance)', definition: 'Insurance required on conventional loans with less than 20% down; removable once equity reaches 20%.' },
  { term: 'Pre-Approval vs. Pre-Qualification', definition: 'Pre-approval verifies credit, income, and assets; pre-qualification relies on unverified borrower estimates.' },
  { term: 'Rate Lock', definition: 'Written lender commitment guaranteeing a specific interest rate and points for a set window (typically 15–45 days).' },
  { term: 'Right of Rescission', definition: 'Federal 3-business-day cooling-off window after signing closing docs on an owner-occupied refinance before the loan funds.' },
  { term: 'Underwriting', definition: 'Formal verification of credit, income, reserves, title, and property appraisal prior to issuing Clear to Close.' },
  { term: 'VA Loan', definition: 'Zero-down, zero-PMI mortgage guaranteed by the U.S. Department of Veterans Affairs for eligible military members and veterans.' },
];

export const faqItems: FaqItem[] = [
  {
    id: 'faq-who',
    question: 'Who is Save Financial (iLoanCA)?',
    answer:
      'Save Financial is an independent California mortgage brokerage (NMLS #377740, DRE #01875766) founded in 2009 with offices in Newport Beach and Marina del Rey. Unlike a retail bank with one rate sheet, we shop 20+ wholesale lenders to match your exact credit, income, and property profile.',
  },
  {
    id: 'faq-credit',
    question: 'What are the minimum credit scores needed?',
    answer:
      'FHA and VA loans start around 580 FICO (with select FHA options at 500 with 10% down). Conventional conforming starts at 620, Bank Statement and DSCR start at 640, and wholesale Jumbo programs typically start at 700.',
  },
  {
    id: 'faq-down',
    question: 'How much down payment do I need in California?',
    answer:
      'VA and USDA loans offer 0% down. Conventional first-time buyers can put 3% down (5% for repeat buyers), FHA is 3.5% down, Bank Statement is 10% down, Jumbo starts at 10% down, and DSCR investment loans typically require 20%–25% down.',
  },
  {
    id: 'faq-docs',
    question: 'What documents do I need to apply?',
    answer:
      'Everyone starts with a government photo ID and 2 months of bank/investment statements. W-2 buyers add 30 days of pay stubs and 2 years of W-2s. Self-employed borrowers can use 2 years of tax returns OR 12–24 months of bank statements OR a CPA P&L. DSCR investors provide a lease or rent schedule.',
  },
  {
    id: 'faq-dscr',
    question: 'How does a DSCR investment loan work?',
    answer:
      'DSCR (Debt Service Coverage Ratio) divides the property’s gross monthly rent by the monthly PITIA mortgage payment. If rent equals or exceeds the payment (1.0x+), you can qualify with no personal tax returns, W-2s, or employment check, and close inside an LLC.',
  },
  {
    id: 'faq-self-employed',
    question: 'Can I qualify if I am self-employed with heavy tax write-offs?',
    answer:
      'Yes! We have closed 2,000+ self-employed California loans using 12- or 24-month business/personal bank statements, CPA-prepared P&L statements, 1099-only, or Asset Depletion programs.',
  },
  {
    id: 'faq-limits',
    question: 'What are the 2027 California conforming loan limits?',
    answer:
      'The 2027 FHFA baseline conforming limit is $855,400, rising to $1,143,100 in San Diego and $1,283,100 in high-cost coastal counties including Los Angeles, Orange, San Francisco, San Mateo, Santa Clara, Alameda, and Marin.',
  },
  {
    id: 'faq-broker-vs-bank',
    question: 'Why use a mortgage broker instead of a big bank?',
    answer:
      'Big banks only sell their own retail products with higher branch overhead. An independent broker compares 20+ wholesale lenders simultaneously, unlocks Non-QM & specialized niches banks do not carry, and closes purchases in ~21 days.',
  },
];

export const videoLibrary: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'How Bank Statement Loans Work for 1099 & Business Owners',
    duration: '03:42',
    topic: 'Self-Employed',
    summary: 'Mike Basti breaks down deposit averaging, expense ratios, and 10% down qualification.',
  },
  {
    id: 'vid-2',
    title: 'Keep Your 3% Mortgage: Standalone HELOC vs. Cash-Out Refi',
    duration: '04:15',
    topic: 'Home Equity',
    summary: 'When a second lien saves thousands in blended interest compared to refinancing your first loan.',
  },
  {
    id: 'vid-3',
    title: 'DSCR 1.0x Explained: Scaling Rentals Without Tax Returns',
    duration: '03:18',
    topic: 'Investors',
    summary: 'Using Form 1007 market rent schedules and LLC vesting for California investment properties.',
  },
  {
    id: 'vid-4',
    title: 'Inside Our $500 Best Price Guarantee',
    duration: '02:05',
    topic: 'Wholesale Pricing',
    summary: 'How to upload a competitor Loan Estimate and let 20+ wholesale lenders compete for your lock.',
  },
];
