// Full lesson content (teaching pages + quiz) keyed by lesson id.
// Only lessons that have content here show the interactive flow; the others
// fall back to a "coming soon" message in LessonDetail.
export const lessonContent = {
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
