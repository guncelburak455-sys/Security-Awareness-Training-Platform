// Full lesson content (teaching pages + quiz) keyed by lesson id.
// Only lessons that have content here show the interactive flow; the others
// fall back to a "coming soon" message in LessonDetail.
export const lessonContent = {
  // Web Exploitation lesson:
  // Added 5 teaching pages about common web application attack concepts and
  // 5 quiz questions to check basic understanding of web exploitation risks.
  // Co-authored-by: Öykü
  'web-exploitation': {
    pages: [
      {
        title: 'What is Web Exploitation?',
        paragraphs: [
          'Web exploitation means abusing weaknesses in websites, web applications, or APIs. Attackers look for places where the application trusts input too much, exposes data, or allows actions without the right checks.',
          'The goal is often to steal data, take over accounts, change content, or move deeper into a company system.',
        ],
        bullets: [
          'Targets websites, forms, APIs, sessions, and server logic.',
          'Often starts with normal-looking input such as text, links, or uploaded files.',
          'Can affect confidentiality, integrity, and availability.',
        ],
      },
      {
        title: 'Input Validation and Injection',
        paragraphs: [
          'Many attacks begin when an application accepts user input and uses it in an unsafe way. If input is treated as code or a command, attackers may change how the application behaves.',
          'SQL injection is a common example: unsafe database queries can allow an attacker to read, change, or delete data.',
        ],
        bullets: [
          'Validate input on the server, not only in the browser.',
          'Use safe query methods instead of building database commands with raw text.',
          'Reject unexpected file types, formats, and values.',
          'Treat every field, header, cookie, and API parameter as untrusted.',
        ],
      },
      {
        title: 'Cross-Site Scripting',
        paragraphs: [
          'Cross-site scripting, often called XSS, happens when a website displays attacker-controlled script to other users. The malicious script runs in the victim browser as if it came from the trusted website.',
          'XSS can steal session data, change what a user sees, or perform actions in the user account.',
        ],
        bullets: [
          'Escape user-generated content before showing it on a page.',
          'Avoid inserting raw HTML from untrusted sources.',
          'Use framework protections correctly instead of bypassing them.',
          'Apply Content Security Policy as an extra layer of defence.',
        ],
      },
      {
        title: 'Authentication and Access Control',
        paragraphs: [
          'Authentication checks who a user is. Access control checks what that user is allowed to do. Web exploitation often succeeds when an application mixes up these two ideas or forgets to check permissions on the server.',
          'For example, changing an ID in a URL should not let a user view another person\'s invoice, profile, or private file.',
        ],
        bullets: [
          'Check permissions on every sensitive request.',
          'Do not rely on hidden buttons or disabled frontend controls for security.',
          'Use secure session handling and expire sessions when needed.',
          'Log unusual access attempts for investigation.',
        ],
      },
      {
        title: 'Reducing Web Application Risk',
        paragraphs: [
          'Good web security combines secure coding, careful configuration, testing, and monitoring. No single control is enough, but layered protections make exploitation much harder.',
          'Teams should keep dependencies updated, review risky changes, test common attack paths, and respond quickly when vulnerabilities are reported.',
        ],
        bullets: [
          'Keep frameworks, packages, and server software updated.',
          'Use HTTPS, secure cookies, and sensible security headers.',
          'Run code reviews and security tests for important features.',
          'Collect logs and alerts for suspicious behaviour.',
          'Provide a clear process for reporting security issues.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What does web exploitation usually target?',
        options: [
          'Only desktop antivirus settings',
          'Weaknesses in websites, web applications, or APIs',
          'Printer ink levels',
          'The colour theme of a website',
        ],
        answer: 1,
        explanation:
          'Web exploitation focuses on weaknesses in web applications, APIs, forms, sessions, and server logic.',
      },
      {
        question: 'Why is unsafe input handling dangerous?',
        options: [
          'It can make buttons look too large',
          'It can let attacker input change commands, queries, or page behaviour',
          'It always blocks legitimate users',
          'It only affects static images',
        ],
        answer: 1,
        explanation:
          'If input is used unsafely, attackers may influence database queries, commands, or content shown to users.',
      },
      {
        question: 'What is cross-site scripting (XSS)?',
        options: [
          'A browser running attacker-controlled script from a trusted website context',
          'A password manager feature',
          'A network cable problem',
          'A method for compressing images',
        ],
        answer: 0,
        explanation:
          'XSS occurs when malicious script runs in a victim browser through a trusted website.',
      },
      {
        question:
          'A user changes an ID in the URL and can view another user\'s private file. What is the main problem?',
        options: [
          'Missing or broken access control',
          'Too many colours in the interface',
          'A slow internet connection',
          'A weak screen brightness setting',
        ],
        answer: 0,
        explanation:
          'The server must check whether the user is allowed to access each sensitive resource.',
      },
      {
        question: 'Which action helps reduce web application risk?',
        options: [
          'Ignoring dependency updates',
          'Trusting all browser-side checks as security controls',
          'Using secure coding, updates, testing, monitoring, and clear reporting',
          'Removing all logs from the system',
        ],
        answer: 2,
        explanation:
          'Layered controls such as secure coding, updates, testing, monitoring, and reporting make exploitation harder.',
      },
    ],
  },
  // Password Security lesson:
  // Added 5 teaching pages about strong passwords, password managers, MFA, and
  // safe password habits, plus 5 quiz questions for learner review.
  // Co-authored-by: Öykü
  passwords: {
    pages: [
      {
        title: 'Why Password Security Matters',
        paragraphs: [
          'Passwords are often the first barrier between an attacker and your accounts. If one password is weak, reused, or shared, a single leak can become access to email, work tools, banking, or personal files.',
          'Good password habits reduce the chance that a stolen database, a guessed login, or a phishing page turns into a full account takeover.',
        ],
        bullets: [
          'A password protects identity, data, and access rights.',
          'Reused passwords allow one breach to affect many accounts.',
          'Strong passwords buy time against guessing and automated attacks.',
        ],
      },
      {
        title: 'What Makes a Password Strong?',
        paragraphs: [
          'A strong password is long, unique, and difficult to predict. Length matters more than complicated substitutions like replacing an "a" with "@", because attackers already test common tricks.',
          'A passphrase made from several unrelated words can be easier to remember and harder to guess than a short password full of symbols.',
        ],
        bullets: [
          'Use at least 14 characters whenever possible.',
          'Avoid names, birthdays, company names, keyboard patterns, and common words.',
          'Prefer unique passphrases such as several unrelated words.',
          'Do not rely on obvious substitutions like "P@ssw0rd".',
        ],
      },
      {
        title: 'Use a Password Manager',
        paragraphs: [
          'A password manager stores your passwords in an encrypted vault. This lets you use a different strong password for every account without memorising all of them.',
          'You only need to remember one very strong master password. The manager can also help you spot fake websites, because it will only autofill on the correct domain.',
        ],
        bullets: [
          'Generate long, random passwords for each account.',
          'Store passwords in an encrypted vault instead of notes or spreadsheets.',
          'Use a strong master password and protect the manager with multi-factor authentication.',
          'Review reused or weak passwords when the manager warns you.',
        ],
      },
      {
        title: 'Multi-Factor Authentication',
        paragraphs: [
          'Multi-factor authentication, or MFA, adds another check after the password. Even if an attacker learns your password, they still need the second factor to sign in.',
          'Authenticator apps and security keys are generally safer than SMS codes, because phone numbers can be stolen or redirected through SIM swap attacks.',
        ],
        bullets: [
          'Enable MFA on email, banking, cloud storage, and work accounts first.',
          'Prefer authenticator apps or hardware security keys when available.',
          'Save recovery codes somewhere secure.',
          'Never share one-time codes with anyone, including people claiming to be support.',
        ],
      },
      {
        title: 'Safe Password Habits',
        paragraphs: [
          'Password security is also about daily behaviour. Attackers often try to trick you into giving away a password instead of guessing it.',
          'Pause before entering credentials on a link from an email or message. Open the service through a saved bookmark or type the official address yourself.',
        ],
        bullets: [
          'Never share passwords in chat, email, or over the phone.',
          'Change a password immediately if you suspect it was exposed.',
          'Do not reuse work passwords for personal services.',
          'Check the website address before signing in.',
          'Report suspicious login prompts or unexpected MFA requests.',
        ],
      },
    ],
    quiz: [
      {
        question: 'Which password habit creates the biggest risk after one website is breached?',
        options: [
          'Using a password manager',
          'Reusing the same password on many accounts',
          'Making passwords longer than 14 characters',
          'Enabling multi-factor authentication',
        ],
        answer: 1,
        explanation:
          'If the same password is reused, attackers can try it on email, work tools, banking, and other services.',
      },
      {
        question: 'Which option is usually the strongest password approach?',
        options: [
          'A short word with common substitutions like P@ssw0rd',
          'Your pet name plus your birth year',
          'A long, unique passphrase made from unrelated words',
          'The same complex password used everywhere',
        ],
        answer: 2,
        explanation:
          'Long and unique passwords or passphrases are harder to guess and safer than predictable patterns.',
      },
      {
        question: 'Why is a password manager useful?',
        options: [
          'It lets you safely reuse one password everywhere',
          'It creates and stores unique strong passwords for each account',
          'It removes the need for multi-factor authentication',
          'It makes short passwords impossible to steal',
        ],
        answer: 1,
        explanation:
          'A password manager helps generate and store different strong passwords so you do not have to memorise them all.',
      },
      {
        question: 'What should you do if someone asks for your one-time MFA code?',
        options: [
          'Share it if they say they are from support',
          'Send it only by email',
          'Never share it and report the request if it seems suspicious',
          'Post it in the team chat so others can verify it',
        ],
        answer: 2,
        explanation:
          'One-time codes are login secrets. Legitimate support teams should not ask you to share them.',
      },
      {
        question: 'What is the safest way to sign in after receiving an unexpected login email?',
        options: [
          'Click the link immediately before it expires',
          'Reply to the email with your password',
          'Open the official website yourself and check the account there',
          'Forward the email to friends for advice',
        ],
        answer: 2,
        explanation:
          'Opening the official website yourself avoids fake links and helps you verify whether the alert is real.',
      },
    ],
  },
  'social-engineering': {
    pages: [
      {
        title: 'What is Social Engineering?',
        paragraphs: [
          'Social engineering is the art of manipulating people into giving up confidential information or performing actions that compromise security. Instead of attacking computers, attackers attack the human — often the weakest link.',
          'Rather than breaking through a firewall, a social engineer simply tricks someone into opening the door for them.',
        ],
        bullets: [
          'Targets people, not just technology',
          'Relies on trust, fear, and habit',
          'Can happen by email, phone, text, or in person',
        ],
      },
      {
        title: 'Common Tactics',
        paragraphs: [
          'Social engineers use several well-known techniques. Recognising them is the first step to resisting them.',
        ],
        bullets: [
          'Pretexting — inventing a believable scenario (e.g. pretending to be IT support).',
          'Baiting — leaving infected USB sticks or offering tempting free downloads.',
          'Tailgating — following an employee through a secure door.',
          'Quid pro quo — offering a "service" in exchange for information.',
        ],
      },
      {
        title: 'Phishing and Its Variants',
        paragraphs: [
          'Phishing is the most common form of social engineering. It comes in several variants depending on the channel used.',
        ],
        bullets: [
          'Phishing — fraudulent emails that look legitimate.',
          'Spear phishing — targeted at a specific person or company.',
          'Vishing — voice phishing carried out over the phone.',
          'Smishing — phishing via SMS text messages.',
        ],
      },
      {
        title: 'Psychological Triggers',
        paragraphs: [
          'Attackers exploit predictable human emotions to bypass rational thinking. Knowing the triggers helps you pause and stay in control.',
        ],
        bullets: [
          'Authority — pretending to be a boss, bank, or official.',
          'Urgency — "act now or your account will be closed".',
          'Fear — threats of fines, account loss, or getting in trouble.',
          'Curiosity — "click to see who viewed your profile".',
          'Trust — impersonating a colleague or a friend.',
        ],
      },
      {
        title: 'How to Protect Yourself',
        paragraphs: [
          'You do not need to be a security expert. A few simple habits stop most attacks.',
        ],
        bullets: [
          'Slow down — urgency is a red flag, not a reason to rush.',
          'Verify identity through an independent channel (call back on an official number).',
          'Never share passwords or one-time codes — legitimate organisations never ask.',
          'Hover over links before clicking; check the real sender address.',
          'Report anything suspicious to your IT or security team.',
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the main target of a social engineering attack?',
        options: [
          'Firewalls and servers',
          'People and their trust',
          'Network cables',
          'Antivirus software',
        ],
        answer: 1,
        explanation:
          'Social engineering targets the human element — manipulating people rather than breaking technology.',
      },
      {
        question:
          'An attacker calls pretending to be from IT support and asks for your password. Which tactic is this?',
        options: ['Baiting', 'Tailgating', 'Pretexting', 'Smishing'],
        answer: 2,
        explanation:
          'Inventing a believable scenario (fake IT support) to gain trust is called pretexting.',
      },
      {
        question: "Which of these is an example of 'smishing'?",
        options: [
          'A fraudulent phone call',
          'A phishing email',
          'A phishing SMS text message',
          'A USB stick left in a parking lot',
        ],
        answer: 2,
        explanation: 'Smishing is phishing carried out through SMS text messages.',
      },
      {
        question:
          "An email says 'Your account will be closed in 1 hour unless you verify now!' Which trigger is being used?",
        options: ['Curiosity', 'Urgency', 'Authority', 'Reward'],
        answer: 1,
        explanation:
          "Creating false time pressure ('act now') is the urgency trigger, designed to stop you thinking clearly.",
      },
      {
        question:
          'What is the safest response to an unexpected request for sensitive information?',
        options: [
          "Reply quickly so you don't get in trouble",
          "Click the link to check if it's real",
          'Verify through an independent, official channel',
          'Forward it to all your colleagues',
        ],
        answer: 2,
        explanation:
          'Always verify via an independent channel — for example, call the organisation back on a known official number.',
      },
    ],
  },
}
