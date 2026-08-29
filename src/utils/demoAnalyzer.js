/**
 * Frontend Demo Analyzer for Phishing Detective.
 * 
 * NOTE: This is a rule-based heuristic analyzer designed for hackathon demonstration.
 * In a production version, this would be replaced with our backend AI/ML inference service.
 */

// Helper to extract domains and emails
const extractEmailDomain = (email) => {
  if (!email || !email.includes('@')) return '';
  return email.split('@')[1].trim().toLowerCase();
};

const extractUrls = (text) => {
  if (!text) return [];
  const urlRegex = /(https?:\/\/[^\s\)\],]+)/gi;
  const matches = text.match(urlRegex) || [];
  return [...new Set(matches)]; // unique URLs
};

const extractDomainFromUrl = (url) => {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `http://${url}`);
    return parsed.hostname.toLowerCase();
  } catch {
    return url.split('/')[0].toLowerCase();
  }
};

/**
 * 1. SENDER ANALYSIS (0 to 30 points)
 */
export const analyzeSender = (sender, subject = '', body = '') => {
  let score = 0;
  const reasons = [];
  const domain = extractEmailDomain(sender);
  const senderLower = sender.toLowerCase();

  // Lookalike/typosquatting detection (e.g., paypa1, micros0ft, goog1e, sup-port)
  const lookalikePatterns = [
    { pattern: /[0-9]/, test: /(paypa1|micros0ft|g00gle|app1e|amaz0n|netf1ix|we11sfarg0)/i, name: "Lookalike brand characters (leetspeak/number substitution)" },
    { pattern: /paypa1/i, name: "Deceptive domain mimicking PayPal" },
    { pattern: /micros0ft/i, name: "Deceptive domain mimicking Microsoft" },
    { pattern: /g00gle/i, name: "Deceptive domain mimicking Google" },
    { pattern: /app1e/i, name: "Deceptive domain mimicking Apple" },
    { pattern: /-(security|alert|support|verify|login|auth|update)\./i, name: "Hyphenated deceptive security subdomain" },
  ];

  let hasLookalike = false;
  for (const item of lookalikePatterns) {
    if (item.test ? item.test.test(domain) : item.pattern.test(domain)) {
      hasLookalike = true;
      score += 20;
      reasons.push(item.name);
      break;
    }
  }

  // Free/public webmail claiming to be official authority or support
  const isGenericWebmail = /(gmail\.com|yahoo\.com|hotmail\.com|outlook\.com|aol\.com|protonmail\.com)$/i.test(domain);
  const authorityKeywordsInName = /(security|support|billing|account-update|helpdesk|verification|it-admin)/i.test(senderLower);
  
  if (isGenericWebmail && authorityKeywordsInName) {
    score += 18;
    reasons.push("Free public email provider used to send official security/support notification");
  }

  // Suspicious TLDs or generic test domains with security keywords
  if (/\.(xyz|top|work|click|country|kim|stream|bid|loan|link|test)$/i.test(domain)) {
    if (/(security|alert|service|verify|portal|update)/i.test(domain)) {
      score += 15;
      reasons.push("Domain contains high-risk security keywords in non-standard domain extension");
    } else {
      score += 6;
      reasons.push("Domain uses non-standard top-level domain");
    }
  }

  // Mismatch between sender name and actual email domain
  if (/paypal/i.test(senderLower) && !domain.endsWith('paypal.com') && !domain.endsWith('paypal.example')) {
    score += 16;
    reasons.push("Sender claims to be PayPal but domain does not match official domain");
  }
  if (/microsoft|office365/i.test(senderLower) && !domain.endsWith('microsoft.com') && !domain.endsWith('office.com')) {
    score += 16;
    reasons.push("Sender claims to be Microsoft/Office but uses an unrelated domain");
  }
  if (/google|gmail/i.test(senderLower) && !domain.endsWith('google.com')) {
    score += 16;
    reasons.push("Sender claims to be Google but domain does not match");
  }

  // Random looking characters/numbers in prefix
  const prefix = sender.split('@')[0] || '';
  if (/^[a-z0-9]{12,}$/i.test(prefix) || (prefix.match(/\d/g) || []).length > 5) {
    score += 8;
    reasons.push("Sender username consists of automated or randomized character sequences");
  }

  // Cap at 30
  score = Math.min(score, 30);

  // Status mapping
  let status = "Looks Normal";
  let statusColor = "safe";
  let summary = "Sender address and domain appear consistent with regular communication.";

  if (score >= 20) {
    status = "Suspicious";
    statusColor = "danger";
    summary = "Sender address exhibits deceptive spoofing or lookalike domain characteristics.";
  } else if (score >= 8) {
    status = "Needs Attention";
    statusColor = "warning";
    summary = "Sender domain is from an unusual or unverified origin.";
  } else {
    reasons.push("No deceptive spoofing or lookalike domain patterns detected.");
  }

  return {
    score,
    maxScore: 30,
    status,
    statusColor,
    sender,
    domain: domain || "Unknown Domain",
    summary,
    reasons: [...new Set(reasons)],
  };
};

/**
 * 2. LINK & DOMAIN ANALYSIS (0 to 40 points)
 */
export const analyzeLinks = (body = '') => {
  let score = 0;
  const reasons = [];
  const urls = extractUrls(body);
  const detectedLinks = [];

  if (urls.length === 0) {
    return {
      score: 0,
      maxScore: 40,
      status: "No Links Detected",
      statusColor: "safe",
      detectedCount: 0,
      links: [],
      summary: "No hyperlinks were found inside the email body.",
      reasons: ["No external web links detected in the message content."],
    };
  }

  for (const url of urls) {
    const domain = extractDomainFromUrl(url);
    const flags = [];
    let urlRisk = 0;

    // HTTP vs HTTPS
    if (url.startsWith('http://')) {
      flags.push("Unencrypted HTTP protocol (no SSL/TLS)");
      urlRisk += 8;
    }

    // IP address in URL host (e.g. http://192.168.1.1/login)
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(domain)) {
      flags.push("Direct IP address used instead of reputable domain name");
      urlRisk += 25;
    }

    // Deceptive lookalike / typosquatting in URL domain
    if (/(paypa1|micros0ft|g00gle|app1e|amaz0n|netf1ix)/i.test(domain)) {
      flags.push("Deceptive domain imitating a well-known brand");
      urlRisk += 25;
    }

    // Suspicious security subdomains or multi-hyphen strings (e.g. login.security-verification.test)
    if (/(login|signin|verify|auth|secure|update|account|wallet|billing|portal)\.(security|alert|portal|check|verify)/i.test(domain) ||
        domain.includes('security-verification') ||
        domain.includes('secure-portal') ||
        domain.includes('paypa1-login')) {
      flags.push("Misleading subdomain pretending to be a security/login portal");
      urlRisk += 20;
    } else if (/(survey-portal|feedback-portal|external-form|survey)/i.test(domain)) {
      flags.push("External unverified third-party feedback portal");
      urlRisk += 12;
    }

    // Suspicious URL path keywords for credential theft
    if (/\/(login|signin|verify|account-recovery|reset-password|auth|confirm|update-card)/i.test(url)) {
      flags.push("Link directs directly to an unverified credential entry / verification path");
      urlRisk += 10;
    }

    // URL shorteners (bit.ly, tinyurl, etc.)
    if (/(bit\.ly|tinyurl\.com|t\.co|is\.gd|buff\.ly|ow\.ly)/i.test(domain)) {
      flags.push("Link shortener masks true destination URL");
      urlRisk += 10;
    }

    score = Math.max(score, urlRisk);
    detectedLinks.push({
      url,
      domain,
      isSuspicious: flags.length > 0,
      flags,
    });
  }

  // Cap at 40
  score = Math.min(score, 40);

  // Overall status
  let status = "Looks Normal";
  let statusColor = "safe";
  let summary = "All detected links point to expected or standard domains.";

  if (score >= 25) {
    status = "Suspicious Links Detected";
    statusColor = "danger";
    summary = "Detected links contain deceptive domains or insecure credential prompts.";
    reasons.push(...detectedLinks.flatMap(l => l.flags));
  } else if (score >= 10) {
    status = "External Links Require Care";
    statusColor = "warning";
    summary = "Email contains external links pointing to unverified web destinations.";
    reasons.push(...detectedLinks.flatMap(l => l.flags));
  } else {
    reasons.push("Links use standard formatting without obvious deceptive patterns.");
  }

  return {
    score,
    maxScore: 40,
    status,
    statusColor,
    detectedCount: urls.length,
    links: detectedLinks,
    summary,
    reasons: [...new Set(reasons)],
  };
};

/**
 * 3. LANGUAGE & URGENCY ANALYSIS (0 to 30 points)
 */
export const analyzeLanguage = (subject = '', body = '') => {
  let score = 0;
  const reasons = [];
  const text = `${subject} \n ${body}`.toLowerCase();
  const detectedPatterns = [];

  // Urgency & time pressure
  const urgencyKeywords = [
    { regex: /(urgent|immediately|within 24 hours|within 48 hours|immediate action|action required|deadline|closes this friday|time sensitive|asap)/i, label: "Time-sensitive call-to-action / deadline pressure" },
    { regex: /(suspended|account restricted|locked|terminated|disabled|loss of access|privileges.*locked)/i, label: "Threat of account suspension or penalty" },
    { regex: /(unauthorized (sign-in|login|access|activity)|security breach|compromised)/i, label: "Fear-inducing security alert" },
  ];

  for (const item of urgencyKeywords) {
    if (item.regex.test(text)) {
      score += 8;
      detectedPatterns.push(item.label);
      reasons.push(item.label);
    }
  }

  // Account / credential verification requests
  const credentialKeywords = [
    { regex: /(verify your credentials|verify your account|confirm your password|update your billing|validate your identity|review your account immediately)/i, label: "Direct request for account or credential verification" },
    { regex: /(click the link below|click here to (verify|unlock|restore|claim))/i, label: "Call-to-action urging user to click an external link" },
  ];

  for (const item of credentialKeywords) {
    if (item.regex.test(text)) {
      score += 7;
      detectedPatterns.push(item.label);
      reasons.push(item.label);
    }
  }

  // Generic / impersonal greetings paired with high urgency
  if (/(dear customer|dear user|dear client|dear member|hello team member)/i.test(text) && score >= 10) {
    score += 4;
    detectedPatterns.push("Impersonal generic greeting paired with urgent requests");
    reasons.push("Uses generic greeting ('Dear Customer') instead of personalized name");
  }

  // Excessive uppercase in subject
  if (subject && subject.length > 5 && subject === subject.toUpperCase() && /[A-Z]/.test(subject)) {
    score += 5;
    detectedPatterns.push("Subject written entirely in capital letters to grab attention");
    reasons.push("All-caps subject line used to create emotional panic");
  }

  // Cap at 30
  score = Math.min(score, 30);

  // Status mapping
  let status = "Normal Tone";
  let statusColor = "safe";
  let summary = "The language is informative and does not exert coercive urgency or fear.";

  if (score >= 20) {
    status = "Urgent / Coercive Language";
    statusColor = "danger";
    summary = "The email creates severe urgency and demands immediate credential verification.";
  } else if (score >= 8) {
    status = "Mild Urgency Detected";
    statusColor = "warning";
    summary = "Contains call-to-action prompts or deadlines that warrant extra caution.";
  } else {
    reasons.push("No high-pressure emotional tactics or suspicious verification prompts detected.");
  }

  return {
    score,
    maxScore: 30,
    status,
    statusColor,
    patterns: detectedPatterns,
    summary,
    reasons: [...new Set(reasons)],
  };
};

/**
 * COMPREHENSIVE EMAIL ANALYZER
 * Combines Sender, Link, and Language scores into a total 0-100 score.
 */
export const analyzeEmailContent = ({ sender = '', subject = '', body = '' }) => {
  const senderResult = analyzeSender(sender, subject, body);
  const linksResult = analyzeLinks(body);
  const languageResult = analyzeLanguage(subject, body);

  const totalScore = Math.min(100, Math.max(0, senderResult.score + linksResult.score + languageResult.score));

  let classification = "Looks Safe";
  let riskLevel = "Low Risk";
  let riskTheme = "safe"; // 'safe' | 'warning' | 'danger'
  let primaryExplanation = "No strong phishing signals were detected across sender, links, or language patterns.";

  if (totalScore >= 61) {
    classification = "Likely Phishing";
    riskLevel = "High Risk";
    riskTheme = "danger";
    primaryExplanation = "This email contains multiple warning signals commonly associated with phishing and credential theft.";
  } else if (totalScore >= 31) {
    classification = "Suspicious";
    riskLevel = "Medium Risk";
    riskTheme = "warning";
    primaryExplanation = "Some warning signs were detected, but the available signals are not enough to confidently classify the email as phishing.";
  }

  // Compile overall "Why this email was flagged" checklist
  const flaggedReasons = [];

  if (senderResult.statusColor === 'danger') {
    flaggedReasons.push("Sender address exhibits deceptive spoofing or lookalike domain characteristics");
  } else if (senderResult.statusColor === 'warning') {
    flaggedReasons.push("Sender domain is from an unfamiliar or unusual origin");
  }

  if (linksResult.statusColor === 'danger') {
    flaggedReasons.push("Detected links point to deceptive domains or unencrypted login destinations");
  } else if (linksResult.statusColor === 'warning') {
    flaggedReasons.push("Contains external links that direct away from verified official sources");
  }

  if (languageResult.statusColor === 'danger') {
    flaggedReasons.push("Uses urgent, fear-inducing language to pressure immediate action");
  } else if (languageResult.statusColor === 'warning') {
    flaggedReasons.push("Includes time-sensitive call-to-action prompts");
  }

  if (flaggedReasons.length === 0) {
    flaggedReasons.push("Sender domain matches expected format");
    flaggedReasons.push("No deceptive link patterns identified");
    flaggedReasons.push("Language is neutral and informational");
  }

  // Safety actions tailored to risk
  let safetyActions = [];
  if (riskTheme === 'danger') {
    safetyActions = [
      { id: 1, text: "Do not click any links or download attachments in this email.", icon: "Ban" },
      { id: 2, text: "Verify the sender by visiting the official website directly (type the URL manually in your browser).", icon: "ShieldCheck" },
      { id: 3, text: "Never enter your password, MFA code, or personal data on unverified pages.", icon: "Lock" },
      { id: 4, text: "Report the email to your organization's IT department or email provider as phishing.", icon: "AlertTriangle" },
    ];
  } else if (riskTheme === 'warning') {
    safetyActions = [
      { id: 1, text: "Double-check the sender's full email address before responding or clicking.", icon: "Eye" },
      { id: 2, text: "Hover over any links to preview their destination domain before clicking.", icon: "ExternalLink" },
      { id: 3, text: "If this email claims to be from a colleague or service, verify with them via a separate channel.", icon: "PhoneCall" },
      { id: 4, text: "Do not share confidential company or personal information.", icon: "ShieldAlert" },
    ];
  } else {
    safetyActions = [
      { id: 1, text: "Even though no obvious phishing signals were found, stay vigilant with unexpected emails.", icon: "CheckCircle" },
      { id: 2, text: "Ensure future correspondence continues to come from verified sender addresses.", icon: "MailCheck" },
      { id: 3, text: "Keep your browser and antivirus software updated.", icon: "Shield" },
    ];
  }

  return {
    id: `analysis-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    formattedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    email: {
      sender,
      subject,
      body,
    },
    riskScore: totalScore,
    classification,
    riskLevel,
    riskTheme,
    primaryExplanation,
    flaggedReasons,
    signals: {
      sender: senderResult,
      links: linksResult,
      language: languageResult,
    },
    safetyActions,
    isDemoScore: true,
  };
};
