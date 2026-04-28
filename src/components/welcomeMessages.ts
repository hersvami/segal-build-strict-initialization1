export type MessageType = 'gmail' | 'mail' | 'copy' | 'whatsapp' | 'sms';

type WelcomeParams = {
  customerName: string;
  customerEmail: string;
  projectName: string;
  companyName: string;
  companyAbn: string;
  companyLicence: string;
  companyEmail: string;
  companyPhone: string;
  portalUrl: string;
  tempPassword: string;
  type: MessageType;
};

export function buildWelcomeMessage(p: WelcomeParams): string {
  const {
    customerName, customerEmail, projectName, companyName, companyAbn,
    companyLicence, companyEmail, companyPhone, portalUrl, tempPassword, type,
  } = p;

  // SMS / WhatsApp — short format
  if (type === 'whatsapp' || type === 'sms') {
    return [
      `Hi ${customerName},`,
      '',
      `Welcome to ${companyName}! Your project "${projectName}" is set up.`,
      '',
      `View & download your quotation here: ${portalUrl}`,
      '',
      `Login: ${customerEmail}`,
      `Temp password: ${tempPassword}`,
      '',
      `Questions? Call ${companyPhone} or reply here.`,
      '',
      `— ${companyName}`,
    ].join('\n');
  }

  // Email — full professional format
  const lines = [
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `  ${companyName}`,
    `  ABN: ${companyAbn}  |  ${companyLicence}`,
    `  📞 ${companyPhone}  |  📧 ${companyEmail}`,
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    `Dear ${customerName},`,
    '',
    `Thank you for choosing ${companyName}. We're delighted to welcome you and look forward to bringing your project to life.`,
    '',
    `Your project "${projectName}" has been created in our system and we're ready to begin preparing your detailed quotation.`,
    '',
    '',
    'YOUR PROJECT',
    '─────────────',
    `  📋  Project:   ${projectName}`,
    `  👤  Client:    ${customerName}`,
    `  📧  Email:     ${customerEmail}`,
    '',
    '',
    'YOUR ONLINE PORTAL',
    '──────────────────',
    `We've set up a personal online portal where you can manage everything related to your project — from viewing and downloading your quotation, to approving work and tracking progress.`,
    '',
    `  🌐  Portal:     ${portalUrl}`,
    `  📧  Login:      ${customerEmail}`,
    `  🔑  Password:   ${tempPassword}`,
    '',
    'Please log in and update your password on your first visit.',
    '',
    '',
    'WHAT HAPPENS NEXT',
    '─────────────────',
    '  1.  We\'ll conduct a thorough assessment of your requirements',
    '  2.  A detailed quotation will be prepared and sent to your portal',
    '  3.  You\'ll receive a notification when it\'s ready to view',
    '  4.  Review the quotation, then approve or request changes — all online',
    '  5.  Once approved, we\'ll schedule the works and keep you updated every step of the way',
    '',
    '',
    'THROUGH YOUR PORTAL YOU CAN',
    '────────────────────────────',
    '  ✓  View and download your quotation or variation documents',
    '  ✓  Review a full breakdown of the scope of works',
    '  ✓  Approve quotes with a digital signature',
    '  ✓  Request a revised quotation if anything needs adjusting',
    '  ✓  Track variations and any changes to the original scope',
    '  ✓  View progress photos and stage-by-stage updates',
    '  ✓  Communicate directly with your project team',
    '',
    '',
    'We pride ourselves on transparency, quality workmanship, and keeping you informed throughout every stage of your project.',
    '',
    'If you have any questions at all, please don\'t hesitate to get in touch:',
    '',
    `  📞  ${companyPhone}`,
    `  📧  ${companyEmail}`,
    '',
    'We look forward to delivering an outstanding result for you.',
    '',
    '',
    'Warm regards,',
    '',
    `${companyName}`,
    `ABN: ${companyAbn}`,
    `${companyLicence}`,
    `${companyPhone}  |  ${companyEmail}`,
    '',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `This is an automated message from ${companyName}.`,
    'Please do not reply directly to this message.',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
  ];

  return lines.join('\n');
}
