export type IncomeSource = 'w2' | 'self-employed' | 'investor' | 'retired';
export type LoanGoal = 'purchase' | 'refinance' | 'heloc' | 'investment';
export type CreditTier = '740+' | '700-739' | '640-699' | 'below-640';

export interface EligibilityInput {
  incomeSource: IncomeSource;
  goal: LoanGoal;
  creditTier: CreditTier;
  exactCreditScore?: number;
  downPaymentPct: number;
  isVeteran?: boolean;
  isFirstTimeBuyer?: boolean;
  hasBankStatements12Mo?: boolean;
  loanAmount?: number;
}

export interface ProgramRecommendation {
  programId: string;
  programName: string;
  score: number;
  badge: string;
  reason: string;
}

function minScoreForTier(tier: CreditTier, exact?: number): number {
  if (typeof exact === 'number' && Number.isFinite(exact)) {
    return exact;
  }
  switch (tier) {
    case '740+':
      return 740;
    case '700-739':
      return 700;
    case '640-699':
      return 640;
    case 'below-640':
      return 580;
  }
}

export function matchLoanPrograms(input: EligibilityInput): ProgramRecommendation[] {
  const results: ProgramRecommendation[] = [];
  const fico = minScoreForTier(input.creditTier, input.exactCreditScore);
  const down = input.downPaymentPct;
  const loanAmt = input.loanAmount ?? 750_000;

  // 1. VA Zero-Down Priority for Veterans
  if (input.isVeteran && (input.goal === 'purchase' || input.goal === 'refinance')) {
    results.push({
      programId: 'va',
      programName: 'VA Home Loan',
      score: 99,
      badge: 'Top Veteran Match',
      reason:
        '0% down payment with $0 monthly PMI and wholesale VA rates—even in high-cost California counties.',
    });
  }

  // 2. Investor / Rental Income Path
  if (input.incomeSource === 'investor' || input.goal === 'investment') {
    if (fico >= 640 && down >= 15) {
      results.push({
        programId: 'dscr',
        programName: 'DSCR Investor Cashflow Loan',
        score: 96,
        badge: 'Best Investor Fit',
        reason:
          'Qualifies directly on property rental income (Gross Rent ÷ PITIA) with no personal tax returns or W-2s, and allows LLC vesting.',
      });
    }
    if (input.incomeSource === 'w2' && fico >= 640 && down >= 15) {
      results.push({
        programId: 'investment-property',
        programName: 'Conventional Investment Property',
        score: 88,
        badge: 'Lowest Agency Rate',
        reason:
          'If full tax returns qualify, agency investment pricing beats Non-QM rates with 15%–20% down.',
      });
    }
    results.push({
      programId: 'fix-and-flip',
      programName: 'Fix & Flip Renovation Bridge',
      score: 72,
      badge: 'Value-Add Option',
      reason:
        'Short-term interest-only acquisition + rehab draw financing if you plan to renovate and resell or refi into DSCR.',
    });
  }

  // 3. Self-Employed Path
  if (input.incomeSource === 'self-employed') {
    if (fico >= 640 && down >= 10) {
      results.push({
        programId: 'bank-statement',
        programName: '12 / 24-Month Bank Statement',
        score: input.hasBankStatements12Mo ? 97 : 93,
        badge: 'Most Popular Self-Employed',
        reason:
          'Uses 12 or 24 months of business/personal bank deposits with as little as 10% down—no tax return write-off penalties.',
      });
    }
    if (fico >= 660 && down >= 15) {
      results.push({
        programId: 'pnl-loan',
        programName: 'CPA Profit & Loss (P&L) Loan',
        score: 89,
        badge: 'Fast Underwriting',
        reason:
          'Qualify with a CPA-signed 12/24-month P&L statement and 15% down without auditing every deposit line.',
      });
    }
  }

  // 4. Retired / High Liquid Assets
  if (input.incomeSource === 'retired') {
    if (down >= 20 && fico >= 640) {
      results.push({
        programId: 'asset-depletion',
        programName: 'Asset Depletion / Utilization',
        score: 94,
        badge: 'Asset-Based Qualify',
        reason:
          'Converts liquid brokerage, cash, and retirement reserves into qualifying monthly income without pay stubs.',
      });
    }
    if (input.goal === 'refinance' || down >= 40) {
      results.push({
        programId: 'reverse',
        programName: 'Reverse Mortgage (HECM & Jumbo 55+)',
        score: 84,
        badge: 'Age 55+ / 62+',
        reason:
          'Eliminates mandatory monthly P&I payments while preserving 100% home ownership.',
      });
    }
  }

  // 5. HELOC / Equity Tap
  if (input.goal === 'heloc') {
    results.push({
      programId: 'heloc',
      programName: 'Standalone HELOC (Up to 90% CLTV)',
      score: 96,
      badge: 'Keep 1st Mortgage Rate',
      reason:
        'Access up to 90% CLTV in home equity without refinancing your existing low-rate first mortgage.',
    });
    results.push({
      programId: 'heloan',
      programName: 'Fixed-Rate Home Equity Loan (HELOAN)',
      score: 90,
      badge: 'Fixed Payment 2nd Lien',
      reason:
        'Lock a predictable fixed-rate lump sum from $50K to $1M while keeping your primary mortgage untouched.',
    });
    results.push({
      programId: 'cash-out-refi',
      programName: 'Cash-Out Refinance',
      score: 79,
      badge: 'Single Consolidated Loan',
      reason:
        'Replace your current first mortgage and pull up to 80% LTV cash out in one wholesale payment.',
    });
  }

  // 6. Standard W-2 / Purchase / Refi
  if (input.goal === 'purchase' || input.goal === 'refinance') {
    // Conventional 3% first-time / 5% standard
    if (fico >= 620 && (down >= 5 || (down >= 3 && input.isFirstTimeBuyer !== false))) {
      results.push({
        programId: 'conventional',
        programName: 'Conventional (Fannie & Freddie)',
        score: fico >= 680 ? 95 : down < 3.5 ? 95 : 89,
        badge: down <= 5 ? 'Low-Down Conforming' : 'Best Wholesale Rate',
        reason:
          down <= 3.5
            ? '3% down first-time buyer conforming option starting at 620 FICO with cancellable PMI.'
            : 'Competitive wholesale fixed rates up to $855,400 standard / $1,283,100 high-cost CA counties.',
      });
    }

    // FHA 3.5% down
    if (down >= 3.5 || fico < 640) {
      results.push({
        programId: 'fha',
        programName: 'FHA Insured Loan',
        score: down >= 3.5 && fico < 660 ? 94 : down < 3.5 ? 82 : 85,
        badge: 'Flexible Credit (580+)',
        reason:
          down < 3.5
            ? 'Requires 3.5% down (just 0.5% more), offering forgiving DTI and 580+ FICO guidelines.'
            : '3.5% down with flexible DTI underwriting and credit scores starting at 580 FICO.',
      });
    }

    // First-Time Buyer DPA
    if (input.goal === 'purchase' && input.isFirstTimeBuyer && down <= 5 && fico >= 640) {
      results.push({
        programId: 'first-time-buyer',
        programName: 'First-Time Buyer (CalHFA & Dream For All)',
        score: 88,
        badge: 'Down Payment Help',
        reason:
          'Layer deferred California CalHFA assistance over FHA or Conventional 3% to cut out-of-pocket cash.',
      });
    }

    // Jumbo when loan > high-cost threshold or explicitly high value
    if (loanAmt > 1_283_100 && fico >= 700 && down >= 10) {
      results.push({
        programId: 'jumbo',
        programName: 'California Wholesale Jumbo',
        score: 95,
        badge: 'High-Value CA Match',
        reason:
          'Wholesale jumbo outlets up to $10M starting at 10% down with 700+ credit.',
      });
    }

    if (input.goal === 'refinance') {
      results.push({
        programId: 'rate-term-refi',
        programName: 'Rate & Term Refinance',
        score: 92,
        badge: 'Lower Payment / Drop PMI',
        reason:
          'Shop 20+ wholesale lenders to lower your rate, shorten to 15 years, or eliminate mortgage insurance.',
      });
    }
  }

  // Deduplicate by programId and sort descending by score
  const uniqueMap = new Map<string, ProgramRecommendation>();
  for (const item of results) {
    const existing = uniqueMap.get(item.programId);
    if (!existing || item.score > existing.score) {
      uniqueMap.set(item.programId, item);
    }
  }

  const sorted = Array.from(uniqueMap.values()).sort((a, b) => b.score - a.score);

  if (sorted.length === 0) {
    return [
      {
        programId: 'fha',
        programName: 'FHA Insured Loan',
        score: 80,
        badge: 'Flexible Baseline',
        reason:
          'Flexible government guidelines starting at 580 FICO and 3.5% down—speak with a Save Financial broker for custom options.',
      },
    ];
  }

  return sorted.slice(0, 5);
}
