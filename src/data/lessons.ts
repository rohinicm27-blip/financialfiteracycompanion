export type TopicKey = 'interest' | 'budgeting' | 'credit' | 'safety';

export interface TopicData {
  key: TopicKey;
  index: string;
  tabTitle: string;
  tabSubtitle: string;
  title: string;
  accentHex: string;
  surfaceTintClass: string;
  summary: string;
  exampleLabel: string;
  example: string;
  tips: string[];
}

export const TOPICS: TopicData[] = [
  {
    key: 'interest',
    index: '01',
    tabTitle: 'Interest',
    tabSubtitle: 'How money grows or costs extra',
    title: 'Understanding Interest (Simple vs. Compound)',
    accentHex: '#6d8736',
    surfaceTintClass: 'bg-[#f3f7ea]',
    summary:
      "Interest is simply the 'rent' paid for using money. When you save in a bank, the bank pays you interest. When you borrow via a loan or credit card, you pay the bank interest.",
    exampleLabel: 'Real-Life Example',
    example:
      'If you save ₹1,000 at 10% compound interest, you earn ₹100 in Year 1. In Year 2, you earn 10% on ₹1,100 (which is ₹110)—meaning your money starts earning money on its own.',
    tips: [
      'Simple Interest is calculated only on your starting amount.',
      'Compound Interest grows faster because you earn interest on past interest.',
      "Always compare interest rates before taking a student loan or using 'Buy Now, Pay Later' apps.",
    ],
  },
  {
    key: 'budgeting',
    index: '02',
    tabTitle: 'Budgeting',
    tabSubtitle: 'Giving every rupee a clear job',
    title: 'Budgeting Without the Stress',
    accentHex: '#0f766e',
    surfaceTintClass: 'bg-[#edf7f6]',
    summary:
      'A budget is not about stopping yourself from having fun. It is a simple plan that ensures your essentials are covered before you spend on extras.',
    exampleLabel: 'The 50/30/20 Rule',
    example:
      'Spend 50% on Needs (food, travel, books), 30% on Wants (movies, eating out), and save 20% for future emergencies.',
    tips: [
      'Track every small UPI payment for one week to spot hidden money leaks.',
      'Save your 20% as soon as you receive your allowance, not whatever is left at month-end.',
      'Keep emergency savings in a separate bank account so you are not tempted to spend it.',
    ],
  },
  {
    key: 'credit',
    index: '03',
    tabTitle: 'Credit',
    tabSubtitle: 'Borrowing smart & credit scores',
    title: 'Credit & Credit Scores Explained',
    accentHex: '#b45309',
    surfaceTintClass: 'bg-[#fdf6e7]',
    summary:
      'Credit means buying something today with a promise to pay later. Your Credit Score (300 to 900) is your financial report card that tells banks how trustworthy you are.',
    exampleLabel: 'Real-Life Example',
    example:
      'Paying your credit card bill in full and on time builds a score above 750, which helps you get lower interest rates on education or home loans later in life.',
    tips: [
      "Never pay only the 'Minimum Amount Due' on a credit card—interest on the rest can exceed 35% per year.",
      'Keep credit usage below 30% of your total limit.',
      'Missing even one EMI or bill payment can drop your credit score.',
    ],
  },
  {
    key: 'safety',
    index: '04',
    tabTitle: 'Digital Safety',
    tabSubtitle: 'Protecting UPI, cards & OTPs',
    title: 'Digital Payment Safety Rules',
    accentHex: '#c2410c',
    surfaceTintClass: 'bg-[#fdf2ec]',
    summary:
      'Digital payments like UPI and cards are fast and convenient, but scammers rely on urgency and fear to trick users into giving away access.',
    exampleLabel: 'Golden Rule',
    example:
      'A UPI PIN or OTP is ONLY required when money is leaving your account—never when someone is sending money to you.',
    tips: [
      'Never share OTPs, CVV numbers, or UPI PINs with anyone—even if they claim to be bank support.',
      "Avoid scanning unknown QR codes sent via WhatsApp or SMS to 'claim refunds'.",
      'Turn on transaction SMS/email alerts and set a daily UPI spending limit in your banking app.',
    ],
  },
];

export interface QuizQuestion {
  id: string;
  topicLabel: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'upi-pin-prize',
    topicLabel: 'Digital Payment Safety',
    prompt:
      'Someone calls claiming you won a cashback prize and asks you to enter your UPI PIN to receive the money. What should you do?',
    options: [
      {
        label: 'A) Enter the UPI PIN quickly before the offer expires',
        isCorrect: false,
        explanation:
          'Entering your UPI PIN authorizes money leaving your account, not entering it. Urgency is a classic scam tactic.',
      },
      {
        label: 'B) Decline immediately — you never need a PIN to receive money',
        isCorrect: true,
        explanation:
          'Correct. Receiving money on UPI is completely passive—a UPI PIN or OTP is only required when you send or approve a debit.',
      },
      {
        label: 'C) Share only the OTP so they can verify my account',
        isCorrect: false,
        explanation:
          'Sharing an OTP hands over authorization to approve transactions or take over your account. Never share OTPs with callers.',
      },
    ],
  },
  {
    id: 'compound-interest',
    topicLabel: 'Interest',
    prompt:
      'You deposit ₹2,000 in an account earning 10% compound interest per year. How much interest do you earn in Year 2 alone?',
    options: [
      {
        label: 'A) ₹200 — the exact same amount every year',
        isCorrect: false,
        explanation:
          '₹200 every year would be Simple Interest. With Compound Interest, Year 2 earns interest on ₹2,200, not ₹2,000.',
      },
      {
        label: 'B) ₹220 — 10% of your Year 1 total of ₹2,200',
        isCorrect: true,
        explanation:
          'Correct. In Year 1 you earn ₹200 (bringing the balance to ₹2,200), so in Year 2 you earn 10% of ₹2,200 = ₹220.',
      },
      {
        label: 'C) ₹400 — double the first year interest',
        isCorrect: false,
        explanation:
          'Compound interest grows steadily by earning interest on prior interest—not by doubling each year automatically.',
      },
    ],
  },
  {
    id: 'budget-habit',
    topicLabel: 'Budgeting',
    prompt:
      'Using the 50/30/20 rule on a ₹6,000 monthly allowance, when is the smartest time to set aside your ₹1,200 (20%) savings?',
    options: [
      {
        label: 'A) On the 1st day when you receive your allowance',
        isCorrect: true,
        explanation:
          'Correct. Paying your savings first ensures your 20% goal is protected before day-to-day wants eat into it.',
      },
      {
        label: 'B) Only if money is left over on the last day of the month',
        isCorrect: false,
        explanation:
          'Waiting until month-end usually leaves ₹0 saved because small untracked expenses fill the gap.',
      },
      {
        label: 'C) Skip savings entirely until you have a full-time salary',
        isCorrect: false,
        explanation:
          'Building the habit with small student amounts creates discipline and an emergency cushion right away.',
      },
    ],
  },
  {
    id: 'credit-minimum-due',
    topicLabel: 'Credit',
    prompt:
      'Your credit card bill is ₹10,000 and the statement shows a "Minimum Amount Due" of ₹500. What happens if you pay only ₹500?',
    options: [
      {
        label: 'A) You avoid all interest because you paid on time',
        isCorrect: false,
        explanation:
          'Paying only the minimum avoids a late fee, but high interest (often 36%+ per year) is charged on the remaining ₹9,500.',
      },
      {
        label: 'B) High interest builds on the remaining ₹9,500 balance',
        isCorrect: true,
        explanation:
          'Correct. Always aim to pay the Full Statement Balance by the due date so you pay zero interest.',
      },
      {
        label: 'C) The bank automatically waives the rest as a student discount',
        isCorrect: false,
        explanation:
          'Banks never waive unpaid credit card balances; revolving debt grows rapidly through monthly compounding interest.',
      },
    ],
  },
];
