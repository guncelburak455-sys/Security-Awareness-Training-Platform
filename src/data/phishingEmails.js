export const phishingEmails = [
  {
    id: 1,
    type: 'EMAIL',
    subject: 'Urgent: Your Account Will Be Suspended',
    sender: 'security@paypa1-support.com',
    senderDisplay: 'PayPal Security Team',
    difficulty: 'Easy',
    body: `Dear valued customer,

We have detected suspicious activity on your account. To prevent suspension, please verify your identity immediately by clicking the link below:

https://paypa1-secure-login.com/verify

Failure to verify within 24 hours will result in permanent account closure.

Best regards,
PayPal Security Team`,
    redFlags: [
      'Suspicious sender email (paypa1 instead of paypal)',
      'Creates urgency and fear',
      'Suspicious link domain (paypa1-secure-login.com)',
      'Threatens account closure',
      'Generic greeting "Dear valued customer"',
    ],
  },
  {
    id: 2,
    type: 'EMAIL',
    subject: "You've Won a Prize!",
    sender: 'lottery@amazon-winner.net',
    senderDisplay: 'Amazon Rewards',
    difficulty: 'Easy',
    body: `Congratulations!

You have been selected as the winner of our monthly Amazon customer loyalty program. You have won a $1,000 Amazon Gift Card!

To claim your prize, click here:
https://amazon-winner.net/claim-prize?id=8827

You must claim within 48 hours or your prize will be forfeited.

Amazon Customer Loyalty Team`,
    redFlags: [
      'Too good to be true offer',
      'Fake sender domain (amazon-winner.net)',
      'Creates urgency with time limit',
      'You never entered a lottery',
      'Suspicious claim link',
    ],
  },
  {
    id: 3,
    type: 'SMS',
    subject: 'Package Delivery Failed',
    sender: '+1 (555) 0123',
    senderDisplay: 'Unknown Number',
    difficulty: 'Medium',
    body: `FedEx: Your package #FX-8841923 could not be delivered due to an incomplete address. 

Please update your delivery information at:
https://fedex-redelivery.tracking-update.com/info

If not updated within 12 hours, your package will be returned to sender.`,
    redFlags: [
      'Unexpected package notification',
      'Suspicious URL (not official FedEx domain)',
      'Urgency with 12-hour deadline',
      'No specific package details provided',
      'SMS from unknown number',
    ],
  },
  {
    id: 4,
    type: 'EMAIL',
    subject: 'IT Department: Password Reset Required',
    sender: 'it-support@yourcompany-secure.com',
    senderDisplay: 'IT Support',
    difficulty: 'Medium',
    body: `Hello Employee,

As part of our quarterly security audit, all employees are required to reset their passwords immediately.

Please click the link below to reset your password:
https://yourcompany-secure.com/password-reset

Your current password will expire in 4 hours. Failure to reset will result in account lockout.

Note: You will need to enter your current password to verify your identity.

Best regards,
IT Support Team`,
    redFlags: [
      'Spoofed internal domain (yourcompany-secure.com)',
      'Asks for current password',
      'Creates false urgency',
      'Generic "Hello Employee" greeting',
      'Unusual password reset procedure',
    ],
  },
  {
    id: 5,
    type: 'EMAIL',
    subject: 'Invoice from Trusted Vendor',
    sender: 'accounts@acme-supplies.com',
    senderDisplay: 'ACME Supplies',
    difficulty: 'Hard',
    body: `Hi,

Please find attached the invoice #INV-2024-0892 for the recent order placed on June 15th.

Amount due: $4,250.00
Payment terms: Net 30
Due date: July 15, 2024

Please process this payment at your earliest convenience. If you have any questions about this invoice, please don't hesitate to contact us.

You can also pay online: https://acme-supplies-payment.com/inv/0892

Kind regards,
Sarah Mitchell
Accounts Receivable
ACME Supplies Ltd.`,
    redFlags: [
      'Unexpected invoice you didn\'t order',
      'Payment link goes to suspicious domain',
      'Pressure to pay quickly',
      'No prior business relationship verified',
      'Attachment could contain malware',
      'Looks very professional - harder to detect',
    ],
  },
  {
    id: 6,
    type: 'EMAIL',
    subject: 'Shared Document: Q3 Financial Report',
    sender: 'noreply@docs-google-drive.com',
    senderDisplay: 'Google Drive',
    difficulty: 'Hard',
    body: `John Smith has shared a document with you.

"Q3 Financial Report - Confidential"

This document requires your review and approval before the board meeting on Friday.

Open Document:
https://docs-google-drive.com/shared/d/q3-financial-report

This link will expire in 24 hours for security purposes.

Google Drive - Keep everything. Share anything.`,
    redFlags: [
      'Fake Google domain (docs-google-drive.com instead of drive.google.com)',
      'Creates urgency with expiring link',
      'References a specific person to build trust',
      'Mimics legitimate Google Drive notification',
      'Confidential tag to entice opening',
      'Professional formatting mimics real Google emails',
    ],
  },
]
