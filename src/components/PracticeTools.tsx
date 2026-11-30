import {useState} from 'react';
import {CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle} from 'lucide-react';
import {QUIZ_QUESTIONS} from '../data/lessons';

const PRESET_INCOMES = [2500, 5000, 10000, 15000];

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export default function PracticeTools() {
  const [income, setIncome] = useState<string>('5000');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const numericIncome = Math.max(0, Number(income) || 0);
  const needs = numericIncome * 0.5;
  const wants = numericIncome * 0.3;
  const savings = numericIncome * 0.2;

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const chosenOptionIdx = selectedOptions[currentQuestion.id];
  const chosenOption =
    chosenOptionIdx !== undefined ? currentQuestion.options[chosenOptionIdx] : undefined;

  const answeredCount = Object.keys(selectedOptions).length;
  const correctCount = QUIZ_QUESTIONS.reduce((sum, q) => {
    const picked = selectedOptions[q.id];
    if (picked !== undefined && q.options[picked]?.isCorrect) {
      return sum + 1;
    }
    return sum;
  }, 0);

  const handleSelectOption = (optionIdx: number) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleResetQuiz = () => {
    setSelectedOptions({});
    setQuestionIndex(0);
  };

  return (
    <section
      aria-label="Interactive Practice Tools"
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
    >
      {/* Left Card: 50/30/20 Student Budget Splitter */}
      <article
        id="budget-splitter"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-xl font-semibold text-[#1f3a52] mb-1.5">
            Try It: Instant 50/30/20 Budget Splitter
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Enter your monthly pocket money or allowance to see a balanced split.
          </p>

          <label
            htmlFor="incomeInput"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            Monthly Allowance / Income (₹)
          </label>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <input
              id="incomeInput"
              type="number"
              min={0}
              step={100}
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="flex-1 min-w-[160px] px-3.5 py-2.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3a52] focus:border-[#1f3a52]"
              placeholder="5000"
            />
            <div className="flex items-center gap-1.5">
              {PRESET_INCOMES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setIncome(String(preset))}
                  className={`px-2.5 py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    numericIncome === preset
                      ? 'bg-[#1f3a52] text-white border-[#1f3a52]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  ₹{preset.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          {/* Visual 50/30/20 Bar */}
          <div
            className="w-full h-3 rounded-full overflow-hidden flex bg-slate-100 mb-5"
            aria-hidden="true"
          >
            <div className="bg-[#1f3a52] h-full" style={{width: '50%'}} />
            <div className="bg-[#0f766e] h-full" style={{width: '30%'}} />
            <div className="bg-[#6d8736] h-full" style={{width: '20%'}} />
          </div>

          {/* Breakdown Rows */}
          <div className="bg-[#eef4f8] rounded-xl p-4 divide-y divide-slate-200/80">
            <div className="pb-3 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1f3a52]">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#1f3a52] inline-block" />
                  50% Needs
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Food, daily travel, hostel & books
                </p>
              </div>
              <span className="text-base font-semibold font-mono tabular-nums text-[#1f3a52] whitespace-nowrap">
                {formatINR(needs)}
              </span>
            </div>

            <div className="py-3 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0f766e]">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#0f766e] inline-block" />
                  30% Wants
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Movies, outings, hobbies & dining out
                </p>
              </div>
              <span className="text-base font-semibold font-mono tabular-nums text-[#0f766e] whitespace-nowrap">
                {formatINR(wants)}
              </span>
            </div>

            <div className="pt-3 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#4f6423]">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#6d8736] inline-block" />
                  20% Savings
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Emergency fund & future goals
                </p>
              </div>
              <span className="text-base font-semibold font-mono tabular-nums text-[#4f6423] whitespace-nowrap">
                {formatINR(savings)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Tip: Move your 20% savings on Day 1.</span>
          <span className="font-mono tabular-nums font-medium text-slate-700">
            Total: {formatINR(numericIncome)}
          </span>
        </div>
      </article>

      {/* Right Card: Quick Check Interactive Quiz */}
      <article
        id="quick-check"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-2">
            <h3 className="text-xl font-semibold text-[#1f3a52]">
              Quick Check: {currentQuestion.topicLabel}
            </h3>
            <span className="text-xs font-mono tabular-nums text-slate-500 whitespace-nowrap">
              Question {questionIndex + 1} / {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-700 mb-4 leading-relaxed">
            {currentQuestion.prompt}
          </p>

          <div className="space-y-2.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = chosenOptionIdx === idx;
              let buttonStyle =
                'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

              if (isSelected && option.isCorrect) {
                buttonStyle =
                  'bg-[#f0f7e6] border-[#6d8736] text-[#2f3e12] font-medium';
              } else if (isSelected && !option.isCorrect) {
                buttonStyle =
                  'bg-[#fef2f2] border-[#dc2626] text-[#7f1d1d] font-medium';
              }

              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3 text-sm rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${buttonStyle}`}
                >
                  <span>{option.label}</span>
                  {isSelected && option.isCorrect && (
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 text-[#4f6423]"
                      aria-hidden="true"
                    />
                  )}
                  {isSelected && !option.isCorrect && (
                    <XCircle
                      className="w-4 h-4 shrink-0 text-[#dc2626]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {chosenOption && (
            <div
              role="status"
              className={`mt-4 p-3.5 rounded-xl border text-sm ${
                chosenOption.isCorrect
                  ? 'bg-[#f0f7e6] border-[#c5d99b] text-[#2f3e12]'
                  : 'bg-[#fef2f2] border-[#fecaca] text-[#7f1d1d]'
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold mb-1">
                {chosenOption.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Correct Answer</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Watch Out — Try Another Option</span>
                  </>
                )}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                {chosenOption.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Quiz Footer Controls */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <div className="text-xs font-mono tabular-nums text-slate-600">
            Score: {correctCount} / {QUIZ_QUESTIONS.length}
            {answeredCount > 0 ? ` (${answeredCount} answered)` : ''}
          </div>

          <div className="flex items-center gap-2">
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
            <button
              type="button"
              disabled={questionIndex === 0}
              onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              disabled={questionIndex === QUIZ_QUESTIONS.length - 1}
              onClick={() =>
                setQuestionIndex((i) => Math.min(QUIZ_QUESTIONS.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#1f3a52] rounded-lg hover:bg-[#172c3f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
