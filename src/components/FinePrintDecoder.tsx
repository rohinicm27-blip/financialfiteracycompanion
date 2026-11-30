import {useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Languages,
  Loader2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

export type DecoderLanguage = 'en' | 'kn' | 'hi';

interface DecodedFinePrint {
  riskLevel: 'High Risk' | 'Caution' | 'Low Risk';
  summary: string;
  redFlags: string[];
  safeNextSteps: string[];
}

interface SampleMessage {
  id: string;
  label: string;
  text: string;
}

const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'zero-emi',
    label: '0% EMI Trap',
    text: 'Congratulations! Buy your new smartphone on 0% Zero-Cost EMI for 9 months at ₹3,333/month. Note: A non-refundable processing fee of ₹999 + 18% GST applies upfront. Interest discount is adjusted upfront, while 18% GST on the monthly interest component is billed on each statement. Foreclosure fee: 3% on remaining principal.',
  },
  {
    id: 'min-due',
    label: 'Credit Card Minimum Due',
    text: 'Your Credit Card Statement is ready. Total Amount Due: ₹14,000. Minimum Amount Due: ₹700 by 5th of next month. Paying only Minimum Amount Due avoids late penalty, while finance charges at 3.5% per month (42% p.a.) + GST apply from the transaction date on the unpaid balance and new purchases.',
  },
  {
    id: 'fake-upi',
    label: 'Fake UPI Refund Message',
    text: 'URGENT: Your failed online order refund of ₹2,499 has been approved! Click http://refund-claim-upi.example/verify within 15 minutes and enter your 4-digit or 6-digit UPI PIN on the collect request to receive the amount directly into your bank account.',
  },
];

const LANGUAGE_LABELS: {key: DecoderLanguage; label: string}[] = [
  {key: 'en', label: 'English'},
  {key: 'kn', label: 'ಕನ್ನಡ (Kannada)'},
  {key: 'hi', label: 'हिन्दी (Hindi)'},
];

export default function FinePrintDecoder() {
  const [inputText, setInputText] = useState<string>(SAMPLE_MESSAGES[0].text);
  const [language, setLanguage] = useState<DecoderLanguage>('en');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [decodedCache, setDecodedCache] = useState<
    Record<string, Partial<Record<DecoderLanguage, DecodedFinePrint>>>
  >({});
  const [lastDecodedText, setLastDecodedText] = useState<string | null>(null);

  const trimmedInput = inputText.trim();
  const activeKey = lastDecodedText ?? trimmedInput;
  const activeResult = activeKey ? decodedCache[activeKey]?.[language] : undefined;

  const runDecode = async (textToDecode: string, targetLang: DecoderLanguage) => {
    const normalized = textToDecode.trim();
    if (normalized.length < 10) {
      setError('Please paste at least 10 characters of a message or clause to decode.');
      return;
    }

    const cached = decodedCache[normalized]?.[targetLang];
    if (cached) {
      setLastDecodedText(normalized);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/decode-fine-print', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          text: normalized,
          language: targetLang,
        }),
      });

      const payload = (await response.json()) as {
        result?: DecodedFinePrint;
        error?: string;
      };

      if (!response.ok || !payload.result) {
        throw new Error(payload.error || 'Could not decode this message right now.');
      }

      setDecodedCache((prev) => ({
        ...prev,
        [normalized]: {
          ...prev[normalized],
          [targetLang]: payload.result,
        },
      }));
      setLastDecodedText(normalized);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong while decoding.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSampleClick = (sample: SampleMessage) => {
    setInputText(sample.text);
    setError(null);
    void runDecode(sample.text, language);
  };

  const handleLanguageChange = (nextLang: DecoderLanguage) => {
    setLanguage(nextLang);
    if (lastDecodedText && lastDecodedText === trimmedInput) {
      void runDecode(lastDecodedText, nextLang);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runDecode(inputText, language);
  };

  const handleClear = () => {
    setInputText('');
    setLastDecodedText(null);
    setError(null);
  };

  const renderRiskBadge = (riskLevel: DecodedFinePrint['riskLevel']) => {
    if (riskLevel === 'High Risk') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b91c1c]">
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>High Risk</span>
        </span>
      );
    }
    if (riskLevel === 'Caution') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b45309]">
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Caution</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3f6212]">
        <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Low Risk</span>
      </span>
    );
  };

  return (
    <section
      aria-label="AI Fine-Print Decoder"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* Left Zone: Input, Sample Buttons & Language Toggle */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-xs font-mono font-medium text-slate-500">
                Topic 05 · Gemini Fine-Print Tool
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#1f3a52] [text-wrap:balance] mb-2">
              AI Fine-Print Decoder
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Paste any bank fee message, credit card offer, loan clause, or suspicious UPI link message to spot hidden costs and scam traps.
            </p>
          </div>

          {/* 3 One-Click Sample Buttons */}
          <div>
            <div className="text-xs font-semibold text-slate-700 mb-2">
              Try a sample message:
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MESSAGES.map((sample) => {
                const isCurrent = trimmedInput === sample.text.trim();
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSampleClick(sample)}
                    disabled={loading}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                      isCurrent
                        ? 'bg-[#eef4f8] border-[#1f3a52] text-[#1f3a52]'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="finePrintInput"
                className="text-xs font-semibold text-slate-800"
              >
                Message or Clause to Decode
              </label>
              <span className="text-xs font-mono tabular-nums text-slate-400">
                {inputText.length} / 4000
              </span>
            </div>
            <textarea
              id="finePrintInput"
              rows={6}
              maxLength={4000}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste a bank SMS, 0% EMI offer terms, credit card statement note, or UPI payment message..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#1f3a52] focus:border-[#1f3a52] resize-y leading-relaxed"
            />
          </div>

          {/* Language Toggle */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
              <Languages className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Explanation Language</span>
            </div>
            <div
              role="group"
              aria-label="Choose explanation language"
              className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg"
            >
              {LANGUAGE_LABELS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLanguageChange(item.key)}
                  disabled={loading}
                  className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap truncate disabled:opacity-50 ${
                    language === item.key
                      ? 'bg-white text-[#1f3a52] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={loading || trimmedInput.length < 10}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1f3a52] rounded-xl hover:bg-[#172c3f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Decoding...</span>
                </>
              ) : (
                <span>Decode Fine Print</span>
              )}
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={loading || inputText.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </form>
      </div>

      {/* Right Zone: Structured 3-Card Gemini Output */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
            <div>
              <h3 className="text-base font-semibold text-[#1f3a52]">
                Decoded Breakdown
              </h3>
              <p className="text-xs text-slate-500">
                Plain summary, hidden costs, and safe actions
              </p>
            </div>

            {activeResult ? (
              <div className="flex items-center gap-3">
                {renderRiskBadge(activeResult.riskLevel)}
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {LANGUAGE_LABELS.find((l) => l.key === language)?.label}
                </span>
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400">
                Ready to analyze
              </span>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#7f1d1d] text-sm"
            >
              <div className="font-semibold mb-1">Could not complete decoding</div>
              <p className="text-xs sm:text-sm leading-relaxed">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center">
              <Loader2
                className="w-7 h-7 text-[#1f3a52] animate-spin mb-3"
                aria-hidden="true"
              />
              <div className="text-sm font-semibold text-[#1f3a52]">
                Reading fine print with Gemini...
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Checking for hidden fees, interest traps, and payment safety risks
              </p>
            </div>
          ) : activeResult ? (
            <div className="space-y-4">
              {/* 1. Plain-Language Summary */}
              <div className="bg-[#eef4f8] border border-slate-200/80 rounded-xl p-4 sm:p-5">
                <div className="text-xs font-semibold text-[#1f3a52] mb-1.5">
                  1. Plain-Language Summary
                </div>
                <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {activeResult.summary}
                </p>
              </div>

              {/* 2. Red Flags & Hidden Costs */}
              <div className="bg-[#fdf2ec] border border-slate-200/80 rounded-xl p-4 sm:p-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9a3412] mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>2. Red Flags &amp; Hidden Costs</span>
                </div>
                <ul className="space-y-2">
                  {activeResult.redFlags.map((flag, idx) => (
                    <li
                      key={`${flag}-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-[#9a3412] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Safe Next Steps */}
              <div className="bg-[#f3f7ea] border border-slate-200/80 rounded-xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3f6212]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>3. Safe Next Steps</span>
                  </div>

                  {/* Quick inline translate toggle */}
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-slate-500">Translate:</span>
                    {LANGUAGE_LABELS.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handleLanguageChange(item.key)}
                        className={`px-2 py-0.5 rounded-md font-medium transition-colors cursor-pointer ${
                          language === item.key
                            ? 'bg-[#1f3a52] text-white'
                            : 'bg-white/80 text-slate-700 hover:bg-white border border-slate-200'
                        }`}
                      >
                        {item.key === 'en'
                          ? 'English'
                          : item.key === 'kn'
                            ? 'ಕನ್ನಡ'
                            : 'हिन्दी'}
                      </button>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2">
                  {activeResult.safeNextSteps.map((step, idx) => (
                    <li
                      key={`${step}-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-[#3f6212] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-[#1f3a52] mb-1">
                  1. Plain-Language Summary
                </div>
                <p className="text-sm text-slate-600">
                  Translates dense bank terms, percentages, and urgency hooks into straightforward student language.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-[#1f3a52] mb-1">
                  2. Red Flags &amp; Hidden Costs
                </div>
                <p className="text-sm text-slate-600">
                  Flags upfront processing fees, GST on EMI interest, revolving credit charges, and UPI PIN or link scams.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-[#1f3a52] mb-1">
                  3. Safe Next Steps (English, ಕನ್ನಡ, हिन्दी)
                </div>
                <p className="text-sm text-slate-600">
                  Gives practical steps to protect your money, with instant translation into simple Kannada or Hindi.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3 text-xs text-slate-500">
          <span>Click any sample button or paste your own text, then press Decode Fine Print.</span>
        </div>
      </div>
    </section>
  );
}
