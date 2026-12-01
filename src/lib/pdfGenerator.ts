import { jsPDF } from 'jspdf';
import { config } from '../config';
import { formatCurrency } from './services';

export interface PreApprovalLetterData {
  borrowerName: string;
  maxPurchasePrice: number;
  maxLoanAmount: number;
  downPaymentPct: number;
  loanType: string;
  propertyLocation: string;
  issueDate: string;
  expiryDate: string;
  loanOfficerName: string;
  loanOfficerNmls: string;
  letterId: string;
}

export function downloadPreApprovalPdf(data: PreApprovalLetterData): void {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });

  // Navy header bar
  doc.setFillColor(32, 48, 128);
  doc.rect(0, 0, 612, 86, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('Save Financial', 48, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    `${config.tagline}  |  Company NMLS #${config.nmlsCompany}  |  CA DRE #${config.dreCompany}`,
    48,
    60
  );

  // Orange accent strip
  doc.setFillColor(240, 128, 48);
  doc.rect(0, 86, 612, 5, 'F');

  // Title
  doc.setTextColor(32, 48, 128);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.text('PRE-APPROVAL LETTER (VERIFIED)', 48, 134);

  doc.setTextColor(82, 89, 116);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Letter Reference: ${data.letterId}`, 48, 154);
  doc.text(`Issue Date: ${data.issueDate}    |    Expiration Date: ${data.expiryDate}`, 48, 170);

  // Summary box
  doc.setFillColor(239, 244, 250);
  doc.setDrawColor(227, 231, 240);
  doc.roundedRect(48, 192, 516, 155, 8, 8, 'FD');

  const rows: [string, string][] = [
    ['Borrower(s):', data.borrowerName],
    ['Target Area:', data.propertyLocation],
    ['Loan Program:', data.loanType],
    ['Maximum Purchase Price:', formatCurrency(data.maxPurchasePrice)],
    ['Maximum Loan Amount:', `${formatCurrency(data.maxLoanAmount)} (${data.downPaymentPct}% Down)`],
    ['Estimated Closing Window:', '21 Days from Complete File'],
  ];

  let y = 218;
  for (const [label, value] of rows) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(82, 89, 116);
    doc.text(label, 66, y);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(19, 26, 50);
    doc.text(value, 245, y);
    y += 22;
  }

  // Body paragraphs
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(19, 26, 50);
  const p1 =
    'Save Financial has reviewed the borrower credit profile, verified income documentation, and liquid asset reserves. Based on current wholesale lender underwriting guidelines, the borrower is pre-approved up to the maximum purchase price and loan amount listed above.';
  const splitP1 = doc.splitTextToSize(p1, 516);
  doc.text(splitP1, 48, 378);

  const p2 =
    'Note: Unlike an unverified pre-qualification, this Pre-Approval reflects documented review of credit, income, and assets. Final loan approval remains subject to an acceptable property appraisal, clear title report, homeowners insurance binder, and no material adverse change in financial status.';
  const splitP2 = doc.splitTextToSize(p2, 516);
  doc.text(splitP2, 48, 434);

  // Signature block
  doc.setDrawColor(227, 231, 240);
  doc.line(48, 516, 564, 516);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(32, 48, 128);
  doc.text(data.loanOfficerName, 48, 540);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(82, 89, 116);
  doc.text(
    `Licensed Mortgage Loan Originator · NMLS #${data.loanOfficerNmls} · ${config.primaryPhoneDisplay}`,
    48,
    556
  );
  doc.text(`${config.offices[0].addressLine1}, ${config.offices[0].addressLine2}`, 48, 572);

  // Compliance Footer
  doc.setFontSize(8.5);
  doc.setTextColor(118, 118, 130);
  doc.text(
    'Equal Housing Opportunity. All loans subject to credit approval. Rates and terms subject to change without notice.',
    48,
    740
  );

  doc.save(`SaveFinancial-PreApproval-${data.letterId}.pdf`);
}
