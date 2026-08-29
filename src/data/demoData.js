/**
 * Comprehensive student-friendly demo datasets for:
 * 1. Email / Text messages
 * 2. Direct URLs (Website & link scanner)
 * 3. QR Codes (Quishing scanner)
 * 4. Screenshots (Visual message analyzer)
 * 
 * All domains and IPs are fictional (.example / .test / private test ranges).
 */

export const DEMO_EMAILS = [
  {
    id: "demo-email-high",
    label: "High Risk Email (Phishing)",
    tag: "Phishing Demo",
    expectedRisk: "Likely Phishing",
    expectedScore: 90,
    type: "email",
    sender: "security@paypa1-alert.example",
    subject: "Urgent: Your account access has been temporarily restricted",
    body: `Dear Customer,

We detected an unauthorized sign-in attempt on your account from an unknown device in Moscow, Russia.

For your protection, your account has been temporarily restricted. You must verify your identity within 24 hours to prevent permanent account suspension.

Please verify your credentials immediately by clicking the link below:
http://paypa1-login.security-verification.test/auth?token=98432

If you do not complete this verification immediately, your funds and account privileges will remain locked.

Sincerely,
Customer Security Operations`,
  },
  {
    id: "demo-email-medium",
    label: "Medium Risk Email (Suspicious)",
    tag: "Suspicious Demo",
    expectedRisk: "Suspicious",
    expectedScore: 51,
    type: "email",
    sender: "notifications@internal-survey-portal.test",
    subject: "Action Required: Annual workplace feedback submission deadline",
    body: `Hello Team Member,

Our annual workplace engagement survey closes this Friday at 5:00 PM.

Your manager has requested that all active department staff submit their feedback before the deadline to ensure your department's feedback is recorded.

You can access the external evaluation portal here:
http://internal-survey-portal.test/survey-portal?dept=engineering

Note: Submissions are hosted on our third-party survey provider.

Best regards,
Employee Engagement Committee`,
  },
  {
    id: "demo-email-safe",
    label: "Low Risk Email (Looks Safe)",
    tag: "Safe Demo",
    expectedRisk: "Looks Safe",
    expectedScore: 0,
    type: "email",
    sender: "updates@techweekly-digest.example",
    subject: "This Week in Tech: Open Source Highlights & Web Security",
    body: `Hi there,

Welcome to this week's edition of the TechWeekly Digest!

Here are our top community highlights for this week:
- How modern web frameworks are improving rendering speeds
- An introduction to DNS security best practices
- Open source tools for student developers and hackathon projects

You can read the full digest articles on our community blog at:
https://techweekly-digest.example/blog/issue-104

Have a great week of coding!
The TechWeekly Team

---
You received this email because you subscribed to TechWeekly Digest. 
Manage your preferences or unsubscribe: https://techweekly-digest.example/unsubscribe`,
  }
];

export const DEMO_URLS = [
  {
    id: "demo-url-high",
    label: "High Risk URL (Lookalike Phishing)",
    tag: "Phishing Link",
    expectedRisk: "Likely Phishing",
    expectedScore: 88,
    type: "url",
    url: "http://paypa1-security-verification.test/login?auth_token=89432",
    description: "Unencrypted HTTP link with number replacement ('1' for 'l') and fake login destination.",
  },
  {
    id: "demo-url-medium",
    label: "Medium Risk URL (Unverified Portal)",
    tag: "Suspicious Link",
    expectedRisk: "Suspicious",
    expectedScore: 52,
    type: "url",
    url: "http://campus-survey-feedback.test/submit-entry",
    description: "External survey portal link using unencrypted HTTP and non-standard TLD.",
  },
  {
    id: "demo-url-safe",
    label: "Safe URL (Standard HTTPS)",
    tag: "Safe Link",
    expectedRisk: "Looks Safe",
    expectedScore: 0,
    type: "url",
    url: "https://cs-club.university.example/hackathon-2026/schedule",
    description: "Valid HTTPS URL pointing to official student university organization page.",
  }
];

export const DEMO_QR_CODES = [
  {
    id: "demo-qr-high",
    label: "Fake Parking Ticket QR (Quishing)",
    tag: "Quishing Attack",
    expectedRisk: "Likely Phishing",
    expectedScore: 92,
    type: "qr",
    targetUrl: "http://city-parking-pay.quick-fine-resolve.test/pay-ticket?id=9403",
    qrTitle: "URGENT: Outstanding City Parking Citation",
    description: "A fraudulent sticker placed over a real parking meter redirecting to a payment credential harvesting page.",
    contextNote: "Placed as a physical sticker on campus meters urging payment within 24 hours.",
  },
  {
    id: "demo-qr-medium",
    label: "Public Wi-Fi Sign-in QR",
    tag: "Suspicious QR",
    expectedRisk: "Suspicious",
    expectedScore: 56,
    type: "qr",
    targetUrl: "http://free-coffee-guest-login.test/guest-register",
    qrTitle: "Free High-Speed Coffee Shop Wi-Fi",
    description: "Unencrypted guest portal QR code prompting for phone number and birthdate.",
    contextNote: "Tabletop tent card found at an open campus cafe.",
  },
  {
    id: "demo-qr-safe",
    label: "Hackathon Event Schedule QR",
    tag: "Safe QR",
    expectedRisk: "Looks Safe",
    expectedScore: 0,
    type: "qr",
    targetUrl: "https://hackathon.university.example/schedule",
    qrTitle: "Phishing Detective Hackathon Schedule",
    description: "Official secure HTTPS link to student hackathon agenda.",
    contextNote: "Printed on official student badge guide.",
  }
];

export const DEMO_SCREENSHOTS = [
  {
    id: "demo-ss-high",
    label: "SMS Bank Scam Screenshot",
    tag: "Phishing SMS",
    expectedRisk: "Likely Phishing",
    expectedScore: 89,
    type: "screenshot",
    title: "Urgent SMS Security Lockout",
    senderInfo: "+1 (800) 555-0199 [Bank Fraud Alert]",
    extractedText: `[BANK ALERT]: We detected a suspicious debit of $849.00 on your account. 
If you did not authorize this transaction, click immediately to lock your card: 
http://secure-card-lock.bank-protect.test/resolve
Failure to verify within 1 hour will finalize this transaction.`,
    description: "Screenshot of a smishing (SMS phishing) attempt creating panic over a fake $849 charge.",
  },
  {
    id: "demo-ss-medium",
    label: "Campus Password Expiring Screenshot",
    tag: "Suspicious SMS/Notice",
    expectedRisk: "Suspicious",
    expectedScore: 54,
    type: "screenshot",
    title: "University IT Password Notice",
    senderInfo: "Campus IT Notification Desk",
    extractedText: `Notice: Your student portal password will expire in 48 hours. 
Please update your credentials through the external staff portal: 
http://student-auth-portal.test/renew-password
Contact support if you need assistance.`,
    description: "Screenshot of a generic password expiration message pointing to an unverified domain.",
  },
  {
    id: "demo-ss-safe",
    label: "Safe Campus Club Announcement",
    tag: "Safe Notice",
    expectedRisk: "Looks Safe",
    expectedScore: 0,
    type: "screenshot",
    title: "Student Coding Meetup",
    senderInfo: "University Computer Science Club",
    extractedText: `Join us this Wednesday at 6:00 PM in Room 304 for our introductory web development workshop! 
Pizza and drinks provided for all attendees. 
RSVP online at https://cs-club.university.example/rsvp
See you all there!`,
    description: "Screenshot of a legitimate student club meeting announcement without threats or urgent demands.",
  }
];
