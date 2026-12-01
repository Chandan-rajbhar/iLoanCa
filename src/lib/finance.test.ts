import { describe, expect, it } from 'vitest';
import {
  buildAmortizationSchedule,
  calculateCapRate,
  calculateCltvEquity,
  calculateDscr,
  calculateFhaPayment,
  calculateMonthlyPI,
  calculateMortgagePayment,
  calculateRecast,
  calculateRefiBreakEven,
} from './finance';

describe('finance.ts mortgage & calculator functions', () => {
  it('computes accurate 30-year fixed monthly P&I and full PITIA payment', () => {
    // $800,000 loan at 6.5% for 30 years -> ~$5,056.54/mo P&I
    const pi = calculateMonthlyPI(800_000, 6.5, 30);
    expect(pi).toBeCloseTo(5056.54, 1);

    const breakdown = calculateMortgagePayment({
      homePrice: 1_000_000,
      downPaymentDollar: 200_000,
      annualRatePct: 6.5,
      termYears: 30,
      propertyTaxPct: 1.1,
      homeInsuranceMonthly: 150,
      hoaMonthly: 100,
    });

    expect(breakdown.loanAmount).toBe(800_000);
    expect(breakdown.ltvPct).toBeCloseTo(80, 2);
    expect(breakdown.pmiMonthly).toBe(0);
    expect(breakdown.propertyTaxMonthly).toBeCloseTo(916.67, 1);
    expect(breakdown.totalMonthly).toBeCloseTo(5056.54 + 916.67 + 150 + 100, 1);
  });

  it('builds amortization schedule and computes extra-payment savings', () => {
    const base = buildAmortizationSchedule(500_000, 6.0, 30, 0);
    expect(base.payoffMonths).toBe(360);
    expect(base.rows[359].remainingBalance).toBeCloseTo(0, 2);
    expect(base.interestSaved).toBe(0);

    const accelerated = buildAmortizationSchedule(500_000, 6.0, 30, 500);
    expect(accelerated.payoffMonths).toBeLessThan(300);
    expect(accelerated.monthsSaved).toBeGreaterThan(60);
    expect(accelerated.interestSaved).toBeGreaterThan(100_000);
  });

  it('computes DSCR ratio and flags sub-1.0 ratios', () => {
    const passing = calculateDscr({
      grossMonthlyRent: 4500,
      monthlyPI: 3100,
      monthlyTax: 650,
      monthlyInsurance: 150,
      monthlyHoa: 100,
    });
    expect(passing.pitia).toBe(4000);
    expect(passing.ratio).toBeCloseTo(1.125, 3);
    expect(passing.belowOne).toBe(false);
    expect(passing.monthlyCashflow).toBe(500);

    const low = calculateDscr({
      grossMonthlyRent: 3400,
      monthlyPI: 3100,
      monthlyTax: 650,
      monthlyInsurance: 150,
      monthlyHoa: 100,
    });
    expect(low.ratio).toBeCloseTo(0.85, 2);
    expect(low.belowOne).toBe(true);
    expect(low.tierLabel).toBe('Sub-1.0x (Select Non-QM Only)');
  });

  it('calculates refinance break-even months and 5-year net savings', () => {
    const result = calculateRefiBreakEven({
      currentMonthlyPI: 4800,
      newLoanAmount: 650_000,
      newAnnualRatePct: 5.875,
      newTermYears: 30,
      closingCosts: 4500,
    });

    expect(result.newMonthlyPI).toBeCloseTo(3844.99, 1);
    expect(result.monthlySavings).toBeCloseTo(955.01, 1);
    expect(result.breakEvenMonths).toBe(5);
    expect(result.fiveYearNetSavings).toBeGreaterThan(50_000);
  });

  it('calculates HELOC / Cash-Out CLTV and max available cash', () => {
    const result = calculateCltvEquity({
      homeValue: 1_200_000,
      firstMortgageBalance: 600_000,
      maxCltvPct: 90,
      requestedDraw: 250_000,
      drawRatePct: 8.25,
    });

    expect(result.maxTotalDebt).toBe(1_080_000);
    expect(result.maxCashAvailable).toBe(480_000);
    expect(result.projectedCltvPct).toBeCloseTo(70.83, 1);
    expect(result.exceedsLimit).toBe(false);
  });

  it('computes FHA payment with 1.75% UFMIP and monthly MIP, plus Cap Rate & Recast', () => {
    const fha = calculateFhaPayment({
      homePrice: 700_000,
      downPaymentPct: 3.5,
      annualRatePct: 5.75,
      termYears: 30,
    });
    expect(fha.baseLoan).toBeCloseTo(675_500, 0);
    expect(fha.upfrontMip).toBeCloseTo(11_821.25, 1);
    expect(fha.totalLoanWithUfmip).toBeCloseTo(687_321.25, 1);

    const cap = calculateCapRate(1_000_000, 72_000, 5, 18_400);
    expect(cap.noi).toBeCloseTo(50_000, 0);
    expect(cap.capRatePct).toBeCloseTo(5.0, 2);

    const recast = calculateRecast(600_000, 6.5, 300, 100_000);
    expect(recast.newBalance).toBe(500_000);
    expect(recast.monthlySavings).toBeGreaterThan(600);
  });
});
