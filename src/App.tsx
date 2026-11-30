import {useState} from 'react';
import {Check, ChevronRight} from 'lucide-react';
import {TOPICS, TopicKey} from './data/lessons';
import TopicLab from './components/TopicLab';
import PracticeTools from './components/PracticeTools';
import FinePrintDecoder from './components/FinePrintDecoder';

type ActiveTabKey = TopicKey | 'decoder';

export default function App() {
  const [activeKey, setActiveKey] = useState<ActiveTabKey>('interest');
  const [completedTopics, setCompletedTopics] = useState<TopicKey[]>([]);

  const activeTopic = TOPICS.find((t) => t.key === activeKey) ?? TOPICS[0];

  const handleSelectTopic = (key: ActiveTabKey) => {
    setActiveKey(key);
  };

  const toggleTopicRead = (key: TopicKey) => {
    setCompletedTopics((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const isTopicCompleted = completedTopics.includes(activeTopic.key);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7f9] text-slate-900">
      {/* Three-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#1f3a52] whitespace-nowrap shrink-0"
          >
            Team Vortex
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#lessons"
              className="hover:text-[#1f3a52] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Lessons
            </a>
            <button
              type="button"
              onClick={() => {
                setActiveKey('decoder');
                scrollToSection('interactive-lab');
              }}
              className="hover:text-[#1f3a52] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              AI Fine-Print Decoder
            </button>
            <a
              href="#budget-splitter"
              className="hover:text-[#1f3a52] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Budget Splitter
            </a>
            <a
              href="#quick-check"
              className="hover:text-[#1f3a52] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Quick Check
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('quick-check')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1f3a52] rounded-lg hover:bg-[#172c3f] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Start Quick Check
            </button>
          </div>
        </div>
      </header>

      {/* Hero Intro Band */}
      <section id="top" className="bg-[#1f3a52] text-white border-b-4 border-[#8da650]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#cbd8e6] mb-3">
                <span>Team Vortex</span>
                <span aria-hidden="true">·</span>
                <span>Student FinTech Module</span>
                <span aria-hidden="true">·</span>
                <span>4 Core Topics &amp; AI Decoder</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance] mb-3">
                Financial Literacy Companion
              </h1>
              <p className="text-base sm:text-lg text-[#d9e2ec] leading-relaxed max-w-xl">
                Interest, budgeting, credit, and digital payment safety explained in plain, everyday language.
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl px-5 py-4 shrink-0">
              <div className="text-xs text-[#cbd8e6] mb-1">Lessons Reviewed</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-white">
                {completedTopics.length} / {TOPICS.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* 4 Core Topic Selectors + 5th AI Fine-Print Decoder Tab */}
        <section id="lessons" aria-label="Core Financial Topics and AI Decoder">
          <div
            role="tablist"
            aria-label="Choose a financial topic or AI decoder"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            {TOPICS.map((topic) => {
              const isActive = topic.key === activeKey;
              const isDone = completedTopics.includes(topic.key);

              return (
                <button
                  key={topic.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTopic(topic.key)}
                  className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 ${
                    isActive
                      ? 'bg-white border-[#1f3a52] ring-1 ring-[#1f3a52]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="text-sm sm:text-[15px] font-semibold text-[#1f3a52] whitespace-nowrap truncate">
                      {topic.index}. {topic.tabTitle}
                    </span>
                    {isDone && (
                      <Check
                        className="w-4 h-4 text-[#4f6423] shrink-0"
                        aria-label="Reviewed"
                      />
                    )}
                  </div>
                  <span className="text-xs text-slate-600 leading-snug">
                    {topic.tabSubtitle}
                  </span>
                </button>
              );
            })}

            {/* 5th Tab: AI Fine-Print Decoder */}
            <button
              type="button"
              role="tab"
              aria-selected={activeKey === 'decoder'}
              onClick={() => handleSelectTopic('decoder')}
              className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 ${
                activeKey === 'decoder'
                  ? 'bg-white border-[#1f3a52] ring-1 ring-[#1f3a52]'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-sm sm:text-[15px] font-semibold text-[#1f3a52] whitespace-nowrap truncate">
                  05. AI Fine-Print Decoder
                </span>
              </div>
              <span className="text-xs text-slate-600 leading-snug">
                Decode bank offers, fees &amp; links
              </span>
            </button>
          </div>
        </section>

        {/* Active Stage: Either AI Fine-Print Decoder OR Two-Zone Lesson & Lab */}
        <div id="interactive-lab">
          {activeKey === 'decoder' ? (
            <FinePrintDecoder />
          ) : (
            <section
              aria-label="Lesson and Interactive Lab"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Lesson Explanation Zone */}
              <article className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-mono font-medium text-slate-500">
                      Topic {activeTopic.index} of 04
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleTopicRead(activeTopic.key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        isTopicCompleted
                          ? 'bg-[#f0f7e6] border-[#c5d99b] text-[#3f6212]'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      {isTopicCompleted ? 'Marked as Read' : 'Mark as Read'}
                    </button>
                  </div>

                  <h2 className="text-2xl sm:text-[26px] font-bold text-[#1f3a52] [text-wrap:balance] mb-3">
                    {activeTopic.title}
                  </h2>

                  <p className="text-base text-slate-700 leading-relaxed mb-6">
                    {activeTopic.summary}
                  </p>

                  {/* Plain-language example callout */}
                  <div
                    className={`${activeTopic.surfaceTintClass} border border-slate-200/90 rounded-xl p-4 sm:p-5 mb-6`}
                  >
                    <div className="text-xs font-semibold text-[#1f3a52] mb-1">
                      {activeTopic.exampleLabel}
                    </div>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
                      {activeTopic.example}
                    </p>
                  </div>

                  {/* Actionable Key Rules */}
                  <div>
                    <h3 className="text-sm font-semibold text-[#1f3a52] mb-3">
                      Key Rules to Remember
                    </h3>
                    <ul className="space-y-2.5">
                      {activeTopic.tips.map((tip, idx) => (
                        <li
                          key={tip}
                          className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Explore the live simulator alongside this lesson
                  </span>
                  {activeTopic.key !== 'safety' ? (
                    <button
                      type="button"
                      onClick={() => {
                        const currentIdx = TOPICS.findIndex(
                          (t) => t.key === activeTopic.key
                        );
                        const next = TOPICS[(currentIdx + 1) % TOPICS.length];
                        setActiveKey(next.key);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1f3a52] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Next Topic
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveKey('decoder')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1f3a52] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Try AI Fine-Print Decoder
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>

              {/* Interactive Lab Zone */}
              <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
                <TopicLab activeTopic={activeTopic.key} />
              </aside>
            </section>
          )}
        </div>

        {/* Bottom Practice Deck: 50/30/20 Splitter + Safety & Finance Quick Check */}
        <PracticeTools />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-500">
          <span>
            Built for <strong className="font-semibold text-[#1f3a52]">Team Vortex</strong> · Making Finance Simple for Students
          </span>
          <span className="text-xs text-slate-500">
            Educational tool only — not licensed financial, tax, or legal advice.
          </span>
        </div>
      </footer>
    </div>
  );
}

