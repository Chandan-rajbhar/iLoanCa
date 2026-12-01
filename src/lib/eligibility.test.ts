import { describe, expect, it } from 'vitest';
import { matchLoanPrograms } from './eligibility';

describe('eligibility.ts loan program matcher', () => {
  it('recommends Conventional (and FHA) for W-2 buyer with 620 credit and 3% down', () => {
    const matches = matchLoanPrograms({
      incomeSource: 'w2',
      goal: 'purchase',
      creditTier: 'below-640',
      exactCreditScore: 620,
      downPaymentPct: 3,
      isFirstTimeBuyer: true,
    });

    const ids = matches.map((m) => m.programId);
    expect(ids).toContain('conventional');
    expect(matches[0].programId).toBe('conventional');
  });

  it('recommends Bank Statement for self-employed with 12-mo bank statements and 10% down', () => {
    const matches = matchLoanPrograms({
      incomeSource: 'self-employed',
      goal: 'purchase',
      creditTier: '700-739',
      downPaymentPct: 10,
      hasBankStatements12Mo: true,
    });

    expect(matches[0].programId).toBe('bank-statement');
    expect(matches[0].reason.toLowerCase()).toContain('bank deposits');
  });

  it('recommends DSCR Investor Cashflow Loan for investor with rental income', () => {
    const matches = matchLoanPrograms({
      incomeSource: 'investor',
      goal: 'investment',
      creditTier: '740+',
      downPaymentPct: 20,
    });

    expect(matches[0].programId).toBe('dscr');
    expect(matches[0].reason.toLowerCase()).toContain('rental');
  });

  it('recommends VA Loan top for veteran with 0% down', () => {
    const matches = matchLoanPrograms({
      incomeSource: 'w2',
      goal: 'purchase',
      creditTier: '700-739',
      downPaymentPct: 0,
      isVeteran: true,
    });

    expect(matches[0].programId).toBe('va');
    expect(matches[0].reason).toContain('0% down');
  });
});
