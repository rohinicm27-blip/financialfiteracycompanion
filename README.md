Financial Literacy Companion
An interactive financial literacy web application built for Team Vortex to help students understand interest, budgeting, credit, digital payment safety, and complex financial fine print in plain, everyday language.
Features
4 Core Learning Modules & Live Simulators
01. Interest: Explains Simple vs. Compound interest alongside an interactive growth chart comparing principal, rate, and duration.
02. Budgeting: Covers the 50/30/20 rule with a small-UPI money-leak tracker showing monthly and annual habit costs.
03. Credit: Explains credit scores (300–900) and includes a credit utilization meter (<30% target) plus a Full Payment vs. Minimum Due interest comparison.
04. Digital Safety: Explains UPI, card, and OTP protection rules with an interactive Receiving vs. Sending money flow inspector.
05. AI Fine-Print Decoder
Paste any bank fee message, credit card offer, loan clause, or suspicious UPI/payment message—or test one of three one-click samples (0% EMI Trap, Credit Card Minimum Due, Fake UPI Refund Message).
Returns structured breakdown cards (Plain-Language Summary, Red Flags & Hidden Costs, and Safe Next Steps) powered by Gemini (gemini-4-hydrogen) via a server-side Express route.
Supports instant explanation translation into English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी).
Instant 50/30/20 Student Budget Splitter
Calculates Needs (50%), Wants (30%), and Savings (20%) for any monthly allowance or income in Indian Rupees (₹), with quick preset amounts.
Quick Check Quiz
Four scenario-based questions covering Digital Safety, Interest, Budgeting, and Credit with immediate explanations and score tracking.
Tech Stack
Frontend: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
Backend: Express (server.ts) serving Vite middleware in development and dist/ in production
AI Integration: @google/genai (gemini-4-hydrogen) called strictly server-side at POST /api/decode-fine-print
Project Structure
Text
├── server.ts                         # Express server + /api/decode-fine-print endpoint
├── index.html                        # HTML entry point & Google Fonts
├── package.json                      # Scripts and dependencies
├── .env.example                      # Environment variable template
└── src/
    ├── App.tsx                       # Main layout, navigation, topic tabs & footer
    ├── index.css                     # Tailwind CSS v4 theme and base styles
    ├── main.tsx                      # React root mount
    ├── data/
    │   └── lessons.ts                # Topic content and Quick Check quiz questions
    └── components/
        ├── TopicLab.tsx              # Interactive simulators for Topics 01–04
        ├── FinePrintDecoder.tsx      # AI Fine-Print Decoder UI (Topic 05)
        └── PracticeTools.tsx         # 50/30/20 Budget Splitter & Quick Check Quiz
Getting Started
Install dependencies
Bash
npm install
Configure environment variables
Copy .env.example to .env and set your Gemini API key:
Env
GEMINI_API_KEY="your_gemini_api_key"
Run in development
Bash
The app runs on http://localhost:3000.
Type-check and build for production
Bash
npm run lint
npm run build
npm start
Disclaimer
Educational tool only — not licensed financial, tax, or legal advice.
