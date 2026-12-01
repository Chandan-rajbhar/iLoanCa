export interface MortgageInput {
  homePrice: number;
  downPaymentDollar: number;
  annualRatePct: number;
  termYears: number;
  propertyTaxPct?: number; // default 1.1%
  homeInsuranceMonthly?: number; // default $150/mo
  hoaMonthly?: number;
  includePmi?: boolean;
}

export interface MortgageBreakdown {
  loanAmount: number;
  ltvPct: number;
  principalAndInterest: number;
  propertyTaxMonthly: number;
  homeInsuranceMonthly: number;
  hoaMonthly: number;
  pmiMonthly: number;
  totalMonthly: number;
}

export interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  extraPayment: number;
  remainingBalance: number;
}

export interface AmortizationSummary {
  rows: AmortizationRow[];
  totalInterest: number;
  totalInterestWithoutExtra: number;
  interestSaved: number;
  payoffMonths: number;
  monthsSaved: number;
}

export interface RefiBreakEvenInput {
  currentMonthlyPI: number;
  newLoanAmount: number;
  newAnnualRatePct: number;
  newTermYears: number;
  closingCosts: number;
}

export interface RefiBreakEvenResult {
  newMonthlyPI: number;
  monthlySavings: number;
  breakEvenMonths: number | null;
  fiveYearNetSavings: number;
}

export interface CltvInput {
  homeValue: number;
  firstMortgageBalance: number;
  maxCltvPct: number;
  requestedDraw: number;
  drawRatePct: number;
}

export interface CltvResult {
  maxTotalDebt: number;
  maxCashAvailable: number;
  projectedCltvPct: number;
  exceedsLimit: boolean;
  estimatedInterestOnlyMonthly: number;
  estimatedAmortized15YrMonthly: number;
}

export interface DscrInput {
  grossMonthlyRent: number;
  monthlyPI: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
}

export interface DscrResult {
  pitia: number;
  ratio: number;
  monthlyCashflow: number;
  belowOne: boolean;
  tierLabel: 'Strong (1.25x+)' | 'Qualifying (1.00x–1.24x)' | 'Sub-1.0x (Select Non-QM Only)';
}

export interface FhaInput {
  homePrice: number;
  downPaymentPct: number;
  annualRatePct: number;
  termYears: number;
  propertyTaxPct?: number;
  homeInsuranceMonthly?: number;
}

export interface FhaResult {
  baseLoan: number;
  upfrontMip: number;
  totalLoanWithUfmip: number;
  principalAndInterest: number;
  monthlyMip: number;
  propertyTaxMonthly: number;
  homeInsuranceMonthly: number;
  totalMonthly: number;
}

function clampNonNegative(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function calculateMonthlyPI(
  principal: number,
  annualRatePct: number,
  termYears: number
): number {
  const p = clampNonNegative(principal);
  const years = clampNonNegative(termYears);
  if (p === 0 || years === 0) return 0;

  const totalMonths = Math.round(years * 12);
  const monthlyRate = clampNonNegative(annualRatePct) / 100 / 12;

  if (monthlyRate === 0) {
    return p / totalMonths;
  }

  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (p * monthlyRate * factor) / (factor - 1);
}

export function calculateMortgagePayment(input: MortgageInput): MortgageBreakdown {
  const homePrice = clampNonNegative(input.homePrice);
  const downDollar = Math.min(homePrice, clampNonNegative(input.downPaymentDollar));
  const loanAmount = Math.max(0, homePrice - downDollar);
  const ltvPct = homePrice > 0 ? (loanAmount / homePrice) * 100 : 0;

  const principalAndInterest = calculateMonthlyPI(
    loanAmount,
    input.annualRatePct,
    input.termYears
  );

  const taxRate = input.propertyTaxPct ?? 1.1;
  const propertyTaxMonthly = (homePrice * clampNonNegative(taxRate)) / 100 / 12;
  const homeInsuranceMonthly = input.homeInsuranceMonthly ?? 150;
  const hoaMonthly = clampNonNegative(input.hoaMonthly ?? 0);

  const shouldIncludePmi = input.includePmi ?? ltvPct > 80.01;
  // Standard conventional PMI estimate ~0.55% annually on base loan when LTV > 80%
  const pmiMonthly = shouldIncludePmi && ltvPct > 80.01 ? (loanAmount * 0.0055) / 12 : 0;

  const totalMonthly =
    principalAndInterest +
    propertyTaxMonthly +
    homeInsuranceMonthly +
    hoaMonthly +
    pmiMonthly;

  return {
    loanAmount,
    ltvPct,
    principalAndInterest,
    propertyTaxMonthly,
    homeInsuranceMonthly,
    hoaMonthly,
    pmiMonthly,
    totalMonthly,
  };
}

export function buildAmortizationSchedule(
  principal: number,
  annualRatePct: number,
  termYears: number,
  extraMonthlyPayment = 0
): AmortizationSummary {
  const p = clampNonNegative(principal);
  const totalMonths = Math.max(1, Math.round(clampNonNegative(termYears) * 12));
  const monthlyRate = clampNonNegative(annualRatePct) / 100 / 12;
  const basePI = calculateMonthlyPI(p, annualRatePct, termYears);
  const extra = clampNonNegative(extraMonthlyPayment);

  const runSchedule = (extraAmt: number): { rows: AmortizationRow[]; totalInterest: number } => {
    const rows: AmortizationRow[] = [];
    let balance = p;
    let totalInterest = 0;

    for (let month = 1; month <= totalMonths && balance > 0.005; month += 1) {
      const interest = balance * monthlyRate;
      const scheduledPrincipal = Math.min(balance, Math.max(0, basePI - interest));
      const appliedExtra = Math.min(balance - scheduledPrincipal, extraAmt);
      const principalPaid = scheduledPrincipal + appliedExtra;
      balance = Math.max(0, balance - principalPaid);
      totalInterest += interest;

      rows.push({
        month,
        payment: interest + principalPaid,
        principal: principalPaid,
        interest,
        extraPayment: appliedExtra,
        remainingBalance: balance,
      });
    }

    return { rows, totalInterest };
  };

  const baseline = runSchedule(0);
  const withExtra = extra > 0 ? runSchedule(extra) : baseline;

  return {
    rows: withExtra.rows,
    totalInterest: withExtra.totalInterest,
    totalInterestWithoutExtra: baseline.totalInterest,
    interestSaved: Math.max(0, baseline.totalInterest - withExtra.totalInterest),
    payoffMonths: withExtra.rows.length,
    monthsSaved: Math.max(0, baseline.rows.length - withExtra.rows.length),
  };
}

export function calculateRefiBreakEven(input: RefiBreakEvenInput): RefiBreakEvenResult {
  const newMonthlyPI = calculateMonthlyPI(
    input.newLoanAmount,
    input.newAnnualRatePct,
    input.newTermYears
  );
  const monthlySavings = input.currentMonthlyPI - newMonthlyPI;
  const costs = clampNonNegative(input.closingCosts);

  const breakEvenMonths =
    monthlySavings > 0 ? Math.ceil(costs / monthlySavings) : null;
  const fiveYearNetSavings = monthlySavings * 60 - costs;

  return {
    newMonthlyPI,
    monthlySavings,
    breakEvenMonths,
    fiveYearNetSavings,
  };
}

export function calculateCltvEquity(input: CltvInput): CltvResult {
  const homeValue = clampNonNegative(input.homeValue);
  const firstBal = clampNonNegative(input.firstMortgageBalance);
  const maxCltv = clampNonNegative(input.maxCltvPct);
  const draw = clampNonNegative(input.requestedDraw);

  const maxTotalDebt = (homeValue * maxCltv) / 100;
  const maxCashAvailable = Math.max(0, maxTotalDebt - firstBal);
  const projectedCltvPct = homeValue > 0 ? ((firstBal + draw) / homeValue) * 100 : 0;
  const exceedsLimit = draw > maxCashAvailable;
  const estimatedInterestOnlyMonthly = (draw * clampNonNegative(input.drawRatePct)) / 100 / 12;
  const estimatedAmortized15YrMonthly = calculateMonthlyPI(draw, input.drawRatePct, 15);

  return {
    maxTotalDebt,
    maxCashAvailable,
    projectedCltvPct,
    exceedsLimit,
    estimatedInterestOnlyMonthly,
    estimatedAmortized15YrMonthly,
  };
}

export function calculateFhaPayment(input: FhaInput): FhaResult {
  const homePrice = clampNonNegative(input.homePrice);
  const downPct = Math.min(100, clampNonNegative(input.downPaymentPct));
  const baseLoan = homePrice * (1 - downPct / 100);
  const upfrontMip = baseLoan * 0.0175;
  const totalLoanWithUfmip = baseLoan + upfrontMip;
  const principalAndInterest = calculateMonthlyPI(
    totalLoanWithUfmip,
    input.annualRatePct,
    input.termYears
  );
  // Standard FHA annual MIP factor (0.55% for most >95% LTV 30-yr loans)
  const annualMipRate = downPct >= 5 ? 0.005 : 0.0055;
  const monthlyMip = (baseLoan * annualMipRate) / 12;
  const propertyTaxMonthly = (homePrice * (input.propertyTaxPct ?? 1.1)) / 100 / 12;
  const homeInsuranceMonthly = input.homeInsuranceMonthly ?? 150;

  return {
    baseLoan,
    upfrontMip,
    totalLoanWithUfmip,
    principalAndInterest,
    monthlyMip,
    propertyTaxMonthly,
    homeInsuranceMonthly,
    totalMonthly:
      principalAndInterest + monthlyMip + propertyTaxMonthly + homeInsuranceMonthly,
  };
}

export function calculateDscr(input: DscrInput): DscrResult {
  const pitia =
    clampNonNegative(input.monthlyPI) +
    clampNonNegative(input.monthlyTax) +
    clampNonNegative(input.monthlyInsurance) +
    clampNonNegative(input.monthlyHoa);
  const rent = clampNonNegative(input.grossMonthlyRent);
  const ratio = pitia > 0 ? rent / pitia : 0;
  const monthlyCashflow = rent - pitia;
  const belowOne = ratio < 1;

  let tierLabel: DscrResult['tierLabel'] = 'Qualifying (1.00x–1.24x)';
  if (ratio >= 1.25) {
    tierLabel = 'Strong (1.25x+)';
  } else if (belowOne) {
    tierLabel = 'Sub-1.0x (Select Non-QM Only)';
  }

  return {
    pitia,
    ratio,
    monthlyCashflow,
    belowOne,
    tierLabel,
  };
}

export function calculateCapRate(
  purchasePrice: number,
  annualGrossRent: number,
  vacancyPct: number,
  annualOperatingExpenses: number
): { noi: number; capRatePct: number } {
  const effectiveGrossIncome =
    clampNonNegative(annualGrossRent) * (1 - clampNonNegative(vacancyPct) / 100);
  const noi = effectiveGrossIncome - clampNonNegative(annualOperatingExpenses);
  const capRatePct = purchasePrice > 0 ? (noi / purchasePrice) * 100 : 0;
  return { noi, capRatePct };
}

export function calculateRecast(
  currentBalance: number,
  annualRatePct: number,
  remainingMonths: number,
  lumpSumPayment: number
): { oldPayment: number; newPayment: number; monthlySavings: number; newBalance: number } {
  const remYears = Math.max(1 / 12, clampNonNegative(remainingMonths) / 12);
  const oldPayment = calculateMonthlyPI(currentBalance, annualRatePct, remYears);
  const newBalance = Math.max(0, clampNonNegative(currentBalance) - clampNonNegative(lumpSumPayment));
  const newPayment = calculateMonthlyPI(newBalance, annualRatePct, remYears);
  return {
    oldPayment,
    newPayment,
    monthlySavings: Math.max(0, oldPayment - newPayment),
    newBalance,
  };
}

export function calculateConstructionInterest(
  constructionBudget: number,
  annualRatePct: number,
  avgDrawPct = 55
): { avgMonthlyInterestOnly: number; peakMonthlyInterestOnly: number } {
  const budget = clampNonNegative(constructionBudget);
  const rate = clampNonNegative(annualRatePct) / 100 / 12;
  return {
    avgMonthlyInterestOnly: budget * (clampNonNegative(avgDrawPct) / 100) * rate,
    peakMonthlyInterestOnly: budget * rate,
  };
}
