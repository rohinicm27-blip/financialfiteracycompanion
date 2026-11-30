import {useMemo, useState} from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {TopicKey} from '../data/lessons';

interface TopicLabProps {
  activeTopic: TopicKey;
}

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));

export default function TopicLab({activeTopic}: TopicLabProps) {
  if (activeTopic === 'interest') {
    return <InterestSimulator />;
  }
  if (activeTopic === 'budgeting') {
    return <MoneyLeakSimulator />;
  }
  if (activeTopic === 'credit') {
    return <CreditUtilizationLab />;
  }
  return <UpiSafetyInspector />;
}

function InterestSimulator() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(8);

  const {series, finalSimple, finalCompound, bonus} = useMemo(() => {
    const points: {year: number; simple: number; compound: number}[] = [];
    for (let y = 0; y <= years; y++) {
      const simple = principal + principal * (rate / 100) * y;
      const compound = principal * Math.pow(1 + rate / 100, y);
      points.push({year: y, simple, compound});
    }
    const last = points[points.length - 1];
    return {
      series: points,
      finalSimple: last.simple,
      finalCompound: last.compound,
      bonus: last.compound - last.simple,
    };
  }, [principal, rate, years]);

  const width = 460;
  const height = 210;
  const padLeft = 56;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(finalCompound * 1.08, principal * 1.2);
  const xFor = (year: number) => padLeft + (year / Math.max(years, 1)) * plotW;
  const yFor = (val: number) => padTop + plotH - (val / maxVal) * plotH;

  const compoundPath = series
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xFor(p.year).toFixed(1)} ${yFor(p.compound).toFixed(1)}`)
    .join(' ');
  const simplePath = series
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xFor(p.year).toFixed(1)} ${yFor(p.simple).toFixed(1)}`)
    .join(' ');

  const yTicks = [0, 0.5, 1].map((fraction) => ({
    val: maxVal * fraction,
    y: yFor(maxVal * fraction),
  }));

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h3 className="text-base font-semibold text-[#1f3a52]">
            Simple vs. Compound Growth Lab
          </h3>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            A = P(1 + r)^t
          </span>
        </div>

        {/* Interactive SVG Chart */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-5">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto"
            role="img"
            aria-label="Chart comparing simple interest linear growth against compound interest exponential growth"
          >
            {yTicks.map((tick, i) => (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={tick.y}
                  x2={width - padRight}
                  y2={tick.y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={tick.y + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-mono"
                >
                  ₹{Math.round(tick.val / 1000)}k
                </text>
              </g>
            ))}

            <path
              d={simplePath}
              fill="none"
              stroke="#64748b"
              strokeWidth="2.25"
              strokeDasharray="5 4"
            />
            <path d={compoundPath} fill="none" stroke="#6d8736" strokeWidth="3" />

            <circle
              cx={xFor(years)}
              cy={yFor(finalCompound)}
              r="4.5"
              fill="#6d8736"
            />
            <circle cx={xFor(years)} cy={yFor(finalSimple)} r="4" fill="#64748b" />

            <text
              x={padLeft}
              y={height - 8}
              className="fill-slate-500 text-[10px] font-mono"
            >
              Year 0
            </text>
            <text
              x={width - padRight}
              y={height - 8}
              textAnchor="end"
              className="fill-slate-500 text-[10px] font-mono"
            >
              Year {years}
            </text>
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#6d8736] inline-block" />
                Compound
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-slate-500 inline-block" />
                Simple
              </span>
            </div>
            <span className="font-mono tabular-nums font-medium text-[#4f6423]">
              Extra compound gain: +{formatINR(bonus)}
            </span>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3.5">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="sim-principal">Starting Deposit</label>
              <span className="font-mono tabular-nums text-[#1f3a52]">
                {formatINR(principal)}
              </span>
            </div>
            <input
              id="sim-principal"
              type="range"
              min={1000}
              max={50000}
              step={1000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-[#1f3a52] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="sim-rate">Annual Rate</label>
                <span className="font-mono tabular-nums text-[#1f3a52]">{rate}%</span>
              </div>
              <input
                id="sim-rate"
                type="range"
                min={2}
                max={20}
                step={1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#1f3a52] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="sim-years">Duration</label>
                <span className="font-mono tabular-nums text-[#1f3a52]">
                  {years} {years === 1 ? 'yr' : 'yrs'}
                </span>
              </div>
              <input
                id="sim-years"
                type="range"
                min={1}
                max={15}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#1f3a52] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-200">
        <div>
          <div className="text-xs text-slate-500">Simple Interest Total</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-slate-700">
            {formatINR(finalSimple)}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Compound Interest Total</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-[#4f6423]">
            {formatINR(finalCompound)}
          </div>
        </div>
      </div>
    </div>
  );
}

function MoneyLeakSimulator() {
  const [dailySmallSpend, setDailySmallSpend] = useState(80);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  const monthlyLeak = dailySmallSpend * daysPerWeek * 4.33;
  const yearlyLeak = dailySmallSpend * daysPerWeek * 52;
  const emergencyMonths = Math.floor(yearlyLeak / 1000);

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h3 className="text-base font-semibold text-[#1f3a52]">
            Small UPI Money-Leak Tracker
          </h3>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            Daily Habits
          </span>
        </div>

        <p className="text-sm text-slate-600 mb-5">
          Small impulsive UPI taps (snacks, iced coffee, short rides) rarely feel big in the moment—adjust the sliders to see their yearly total.
        </p>

        <div className="space-y-4 mb-6">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="leak-daily">Average Impulse UPI Spend</label>
              <span className="font-mono tabular-nums text-[#1f3a52]">
                {formatINR(dailySmallSpend)} / day
              </span>
            </div>
            <input
              id="leak-daily"
              type="range"
              min={20}
              max={400}
              step={10}
              value={dailySmallSpend}
              onChange={(e) => setDailySmallSpend(Number(e.target.value))}
              className="w-full accent-[#0f766e] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="leak-days">Days Per Week</label>
              <span className="font-mono tabular-nums text-[#1f3a52]">
                {daysPerWeek} {daysPerWeek === 1 ? 'day' : 'days'}
              </span>
            </div>
            <input
              id="leak-days"
              type="range"
              min={1}
              max={7}
              step={1}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="w-full accent-[#0f766e] cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Monthly Total</span>
            <span className="font-mono tabular-nums font-semibold text-[#1f3a52]">
              {formatINR(monthlyLeak)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Yearly Total (52 weeks)</span>
            <span className="font-mono tabular-nums font-semibold text-[#0f766e]">
              {formatINR(yearlyLeak)}
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 mt-5 pt-4 border-t border-slate-200">
        Cutting this habit in half saves{' '}
        <span className="font-mono tabular-nums font-semibold text-[#1f3a52]">
          {formatINR(yearlyLeak / 2)}
        </span>{' '}
        a year—enough to build{' '}
        <span className="font-mono tabular-nums font-semibold text-[#1f3a52]">
          {Math.max(1, Math.floor(emergencyMonths / 2))}
        </span>{' '}
        ₹1,000 emergency fund blocks.
      </p>
    </div>
  );
}

function CreditUtilizationLab() {
  const [limit, setLimit] = useState(40000);
  const [balance, setBalance] = useState(10000);
  const [payMode, setPayMode] = useState<'full' | 'minimum'>('full');

  const utilization = Math.min(100, Math.round((balance / Math.max(limit, 1)) * 100));
  const isHealthy = utilization <= 30;
  const isModerate = utilization > 30 && utilization <= 60;

  // Approximate 36% APR (3% monthly) carried over 12 months if paying only minimum 5%
  const minimumDueNow = Math.max(200, Math.round(balance * 0.05));
  const unpaidPortion = Math.max(0, balance - minimumDueNow);
  const estimatedAnnualInterest =
    payMode === 'minimum' ? Math.round(unpaidPortion * 0.36) : 0;

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h3 className="text-base font-semibold text-[#1f3a52]">
            Credit Utilization & Repayment Lab
          </h3>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            Target &lt; 30%
          </span>
        </div>

        {/* Utilization Meter */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-medium text-slate-600">
              Current Credit Usage
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                isHealthy
                  ? 'text-[#3f6212]'
                  : isModerate
                    ? 'text-[#b45309]'
                    : 'text-[#b91c1c]'
              }`}
            >
              {isHealthy ? (
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="font-mono tabular-nums">{utilization}%</span>
              <span>
                {isHealthy
                  ? 'Healthy (<30%)'
                  : isModerate
                    ? 'Elevated (>30%)'
                    : 'High Risk (>60%)'}
              </span>
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                isHealthy
                  ? 'bg-[#6d8736]'
                  : isModerate
                    ? 'bg-[#d97706]'
                    : 'bg-[#dc2626]'
              }`}
              style={{width: `${utilization}%`}}
            />
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3.5 mb-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="credit-limit">Total Card Limit</label>
              <span className="font-mono tabular-nums text-[#1f3a52]">
                {formatINR(limit)}
              </span>
            </div>
            <input
              id="credit-limit"
              type="range"
              min={10000}
              max={100000}
              step={5000}
              value={limit}
              onChange={(e) => {
                const nextLimit = Number(e.target.value);
                setLimit(nextLimit);
                if (balance > nextLimit) setBalance(nextLimit);
              }}
              className="w-full accent-[#1f3a52] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <label htmlFor="credit-balance">Monthly Card Spend</label>
              <span className="font-mono tabular-nums text-[#1f3a52]">
                {formatINR(balance)}
              </span>
            </div>
            <input
              id="credit-balance"
              type="range"
              min={0}
              max={limit}
              step={1000}
              value={balance}
              onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full accent-[#1f3a52] cursor-pointer"
            />
          </div>
        </div>

        {/* Payment Strategy Toggle */}
        <div>
          <div className="text-xs font-medium text-slate-700 mb-2">
            Repayment Choice on Due Date
          </div>
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setPayMode('full')}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                payMode === 'full'
                  ? 'bg-white text-[#1f3a52] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pay Full Bill ({formatINR(balance)})
            </button>
            <button
              type="button"
              onClick={() => setPayMode('minimum')}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                payMode === 'minimum'
                  ? 'bg-white text-[#b91c1c] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Minimum 5% ({formatINR(minimumDueNow)})
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
        <span className="text-slate-600">
          {payMode === 'full'
            ? 'Interest charged when paid in full on time'
            : 'Est. annual interest on unpaid balance (~36% APR)'}
        </span>
        <span
          className={`font-mono tabular-nums text-sm font-semibold ${
            payMode === 'full' ? 'text-[#3f6212]' : 'text-[#b91c1c]'
          }`}
        >
          {formatINR(estimatedAnnualInterest)}
        </span>
      </div>
    </div>
  );
}

function UpiSafetyInspector() {
  const [direction, setDirection] = useState<'receive' | 'send'>('receive');

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h3 className="text-base font-semibold text-[#1f3a52]">
            UPI PIN & OTP Flow Inspector
          </h3>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            Scam Defense
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg mb-5">
          <button
            type="button"
            onClick={() => setDirection('receive')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              direction === 'receive'
                ? 'bg-white text-[#1f3a52] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ArrowDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Receiving ₹500
          </button>
          <button
            type="button"
            onClick={() => setDirection('send')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              direction === 'send'
                ? 'bg-white text-[#1f3a52] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            Sending ₹500
          </button>
        </div>

        {direction === 'receive' ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1f3a52]">
                Money Entering Your Account
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3f6212]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Zero PIN Needed
              </span>
            </div>
            <ol className="text-sm text-slate-600 space-y-2 list-decimal list-inside">
              <li>Sender enters your UPI ID or scans your static QR code.</li>
              <li>Sender enters their own UPI PIN on their phone.</li>
              <li>Money lands in your account with an SMS confirmation.</li>
            </ol>
            <div className="pt-2 border-t border-slate-200 flex items-start gap-2 text-xs text-[#b91c1c] font-medium">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Scam Warning: If someone sends a "Collect Request" or asks for your PIN to credit a refund or prize, it is a trap to debit your money.
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1f3a52]">
                Money Leaving Your Account
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#b45309]">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                PIN Required
              </span>
            </div>
            <ol className="text-sm text-slate-600 space-y-2 list-decimal list-inside">
              <li>You verify the receiver name and exact ₹ amount on screen.</li>
              <li>You enter your private 4- or 6-digit UPI PIN on your device only.</li>
              <li>Your bank debits your account and confirms the transfer.</li>
            </ol>
            <div className="pt-2 border-t border-slate-200 flex items-start gap-2 text-xs text-[#3f6212] font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Safe Habit: Always verify the merchant name displayed inside your UPI app before typing your PIN.
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500 mt-5 pt-4 border-t border-slate-200">
        Never share screen-access apps, OTPs, CVVs, or UPI PINs with anyone claiming to be bank or app support.
      </p>
    </div>
  );
}
