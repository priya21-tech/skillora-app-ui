import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Edit3,
  FileCheck2,
  History,
  Mic,
  MicOff,
  Play,
  RefreshCw,
  Terminal,
  Timer,
  X,
} from 'lucide-react';
import { AppState, EvaluatedPractice, InterviewPrompt } from '../types/skillora';
import { computeRoleMetrics, getRoleById } from '../data/rolesData';
import { evaluateInterviewAnswer } from '../utils/analyzer';

interface InterviewViewProps {
  state: AppState;
  onSaveDraft: (promptId: string, text: string) => void;
  onToggleSavePrompt: (promptId: string) => void;
  onSubmitEvaluation: (evaluation: EvaluatedPractice) => void;
  onOpenBreakdownModal: (evaluation: EvaluatedPractice) => void;
  onOpenMockSessionModal: () => void;
  onShowToast: (title: string, desc: string) => void;
}

export function InterviewView({
  state,
  onSaveDraft,
  onToggleSavePrompt,
  onSubmitEvaluation,
  onOpenBreakdownModal,
  onOpenMockSessionModal,
  onShowToast,
}: InterviewViewProps) {
  const activeRole = getRoleById(state.activeRoleId);
  const metrics = computeRoleMetrics(activeRole, state);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(activeRole.prompts.map((p) => p.category)));
    return ['All Prompts', ...unique];
  }, [activeRole]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All Prompts');
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    activeRole.prompts[activeRole.prompts.length - 1]?.id ?? activeRole.prompts[0].id
  );
  const [workspaceOpen, setWorkspaceOpen] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Sync prompt selection when role changes
  useEffect(() => {
    setSelectedCategory('All Prompts');
    const lastPrompt =
      activeRole.prompts[activeRole.prompts.length - 1] ?? activeRole.prompts[0];
    setSelectedPromptId(lastPrompt.id);
    setWorkspaceOpen(false);
  }, [activeRole.id]);

  const filteredPrompts = useMemo(() => {
    if (selectedCategory === 'All Prompts') return activeRole.prompts;
    return activeRole.prompts.filter((p) => p.category === selectedCategory);
  }, [activeRole.prompts, selectedCategory]);

  const activePrompt: InterviewPrompt =
    filteredPrompts.find((p) => p.id === selectedPromptId) ??
    filteredPrompts[0] ??
    activeRole.prompts[0];

  const currentDraft = state.interviewDrafts[activePrompt.id] ?? '';
  const wordCount = currentDraft.trim().split(/\s+/).filter(Boolean).length;
  const isSaved = Boolean(state.savedPromptIds[activePrompt.id]);

  const speechSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const toggleVoiceDictation = () => {
    if (!speechSupported) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const Win = window as unknown as {
      SpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechCtor = Win.SpeechRecognition ?? Win.webkitSpeechRecognition;
    if (!SpeechCtor) return;

    const recognition = new SpeechCtor();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i += 1) {
        transcript += `${event.results[i][0].transcript} `;
      }
      const combined = `${currentDraft ? `${currentDraft.trim()} ` : ''}${transcript.trim()}`;
      onSaveDraft(activePrompt.id, combined);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleRunRubric = () => {
    if (wordCount < 10) {
      onShowToast(
        'Draft Too Short',
        'Write at least 10 words covering the technical approach before evaluating.'
      );
      return;
    }
    const result = evaluateInterviewAnswer(activePrompt, currentDraft);
    const newEval: EvaluatedPractice = {
      id: `eval-${Date.now()}`,
      roleId: activeRole.id,
      promptId: activePrompt.id,
      promptNumber: activePrompt.numberLabel,
      question: activePrompt.question,
      answerText: currentDraft,
      score: result.score,
      coveredConcepts: result.coveredConcepts,
      missedConcepts: result.missedConcepts,
      feedbackSummary: result.feedbackSummary,
      evaluatedAt: 'Just now',
    };
    onSubmitEvaluation(newEval);
    onShowToast(
      `Rubric Scored: ${result.score}%`,
      `Covered ${result.coveredConcepts.length} of ${activePrompt.expectedConcepts.length} core concepts.`
    );
  };

  const handleRetryPrompt = (promptId: string) => {
    setSelectedCategory('All Prompts');
    setSelectedPromptId(promptId);
    setWorkspaceOpen(true);
  };

  const totalPool = 40;
  const masteredPct = Math.round((metrics.masteredCount / Math.max(1, activeRole.prompts.length)) * 100);

  return (
    <div className="space-y-6">
      {/* Header & Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-7 space-y-1.5">
          <div className="flex items-center gap-2 text-primary">
            <Terminal className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">
              Technical Studio
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-on-surface">
            {activeRole.name} Studio
          </h1>
          <p className="text-sm text-on-surface-variant max-w-2xl">
            Practice structured written answers for your target role with instant local rubric
            evaluations and retained drafts.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-outline bg-surface-container p-4">
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wide block">
              Target Pool
            </span>
            <div className="mt-1.5 flex items-baseline gap-1.5 tabular-nums">
              <span className="font-display font-bold text-2xl sm:text-3xl text-primary">
                {totalPool}
              </span>
              <span className="text-xs font-medium text-secondary">Prompts</span>
            </div>
            <span className="text-[11px] text-on-surface-variant block mt-0.5">
              {activeRole.prompts.length} in {activeRole.shortLabel}
            </span>
          </div>

          <div className="rounded-xl border border-outline bg-surface-container p-4">
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wide block">
              Mastered
            </span>
            <div className="mt-1.5 flex items-baseline gap-1 tabular-nums">
              <span className="font-display font-bold text-2xl sm:text-3xl text-on-surface">
                {metrics.masteredCount}
              </span>
              <span className="text-xs font-medium text-secondary">
                / {activeRole.prompts.length}
              </span>
            </div>
            <div className="w-full bg-surface-high rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-[#F5A623] h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.max(12, masteredPct)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full font-display font-semibold text-xs transition-all shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#F5A623] text-[#1a1200] shadow-sm'
                  : 'bg-surface-container border border-outline text-secondary hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Studio 2-Column Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Primary Column: Featured Active Prompt Card + Draft Workspace */}
        <div className="lg:col-span-7 space-y-4">
          {/* Prompt Quick Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {filteredPrompts.map((p) => {
              const selected = p.id === activePrompt.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPromptId(p.id)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-surface-high border-[#F5A623] text-primary'
                      : 'bg-surface-container border-outline text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {p.numberLabel}
                </button>
              );
            })}
          </div>

          <section className="rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-primary font-bold uppercase">
                  {activePrompt.numberLabel}
                </span>
                <span className="text-on-surface-variant">· {activePrompt.frequencyLabel}</span>
              </div>
              <span className="text-xs font-medium text-primary">Ready to Rehearse</span>
            </div>

            <p className="text-xs font-mono text-on-surface-variant mb-2">
              {activePrompt.category}
            </p>

            <h2 className="font-display font-semibold text-lg sm:text-xl text-on-surface leading-snug mb-5">
              {activePrompt.question}
            </h2>

            {/* Core Concepts Expected */}
            <div className="rounded-xl bg-surface-low border border-outline p-4 mb-5">
              <div className="flex items-center gap-1.5 mb-2.5 text-primary">
                <FileCheck2 className="w-4 h-4" />
                <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
                  Core Concepts Expected
                </span>
              </div>
              <ul className="space-y-2">
                {activePrompt.expectedConcepts.map((concept) => (
                  <li
                    key={concept}
                    className="flex items-start gap-2 text-xs sm:text-sm text-secondary"
                  >
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setWorkspaceOpen((prev) => !prev)}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm shadow-md active:scale-[0.99] transition-all cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>
                  {workspaceOpen ? 'Hide Answer Studio' : 'Write Answer / Voice Rehearse'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleSavePrompt(activePrompt.id);
                  onShowToast(
                    isSaved ? 'Bookmark Removed' : 'Draft Bookmarked',
                    `${activePrompt.numberLabel} ${isSaved ? 'removed from' : 'saved to'} your rehearsal list.`
                  );
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-surface-high hover:bg-surface-highest text-on-surface hover:text-primary font-display font-semibold text-sm transition-colors cursor-pointer"
              >
                {isSaved ? (
                  <BookmarkCheck className="w-4 h-4 text-primary" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
                <span>{isSaved ? 'Saved' : 'Save Draft'}</span>
              </button>
            </div>

            {/* Interactive Draft Studio */}
            {workspaceOpen && (
              <div className="mt-5 pt-5 border-t border-outline space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-secondary font-semibold">
                    Draft Studio (Autosaved)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSaveDraft(activePrompt.id, activePrompt.sampleStructure)}
                      className="text-xs font-medium text-primary hover:underline cursor-pointer"
                    >
                      Insert Outline
                    </button>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={toggleVoiceDictation}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                          isListening
                            ? 'bg-error/20 text-error'
                            : 'bg-surface-high text-on-surface hover:text-primary'
                        }`}
                      >
                        {isListening ? (
                          <MicOff className="w-3.5 h-3.5" />
                        ) : (
                          <Mic className="w-3.5 h-3.5" />
                        )}
                        <span>{isListening ? 'Stop' : 'Dictate'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Close Draft Studio"
                      onClick={() => setWorkspaceOpen(false)}
                      className="text-secondary hover:text-on-surface cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <textarea
                  rows={5}
                  value={currentDraft}
                  onChange={(e) => onSaveDraft(activePrompt.id, e.target.value)}
                  placeholder={`Structure:\n${activePrompt.sampleStructure}`}
                  className="w-full rounded-lg bg-surface-low border border-outline text-on-surface placeholder:text-on-surface-variant/50 text-sm p-3.5 focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-secondary tabular-nums">
                    Word count: {wordCount} · Min 120 recommended
                  </span>
                  <button
                    type="button"
                    onClick={handleRunRubric}
                    className="px-4 py-2 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    Run Local Rubric
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Recent Practice & Rubrics + 15-Minute Mock Session */}
        <div className="lg:col-span-5 space-y-5">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-base sm:text-lg text-on-surface">
                  Recent Practice &amp; Rubrics
                </h2>
              </div>
              <span className="font-mono text-xs text-secondary uppercase tabular-nums">
                {metrics.roleEvaluations.length} Evaluated
              </span>
            </div>

            {metrics.roleEvaluations.length === 0 ? (
              <div className="rounded-xl border border-outline bg-surface-container p-6 text-center space-y-2">
                <p className="font-display font-semibold text-sm text-on-surface">
                  No evaluated answers for {activeRole.name} yet
                </p>
                <p className="text-xs text-on-surface-variant">
                  Open the Draft Studio and run your first local rubric evaluation.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {metrics.roleEvaluations.slice(0, 3).map((ev) => {
                  const strong = ev.score >= 75;
                  return (
                    <article
                      key={ev.id}
                      className="rounded-xl border border-outline bg-surface-container p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] text-primary uppercase font-semibold">
                            {ev.promptNumber}
                          </span>
                          <h3 className="font-display font-semibold text-sm sm:text-base text-on-surface mt-0.5 leading-snug">
                            {ev.question}
                          </h3>
                        </div>

                        <span
                          className={`shrink-0 inline-flex items-center gap-1 text-xs font-mono font-semibold tabular-nums ${
                            strong ? 'text-emerald-400' : 'text-primary'
                          }`}
                        >
                          {strong ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {strong ? 'Strong' : 'Review'} ({ev.score}%)
                          </span>
                        </span>
                      </div>

                      <div className="p-3 rounded-lg bg-surface-high text-xs space-y-1">
                        <div className="font-display font-semibold text-on-surface">
                          Rubric Breakdown
                        </div>
                        <p className="text-on-surface-variant leading-relaxed">
                          {ev.feedbackSummary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-secondary">Evaluated {ev.evaluatedAt}</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleRetryPrompt(ev.promptId)}
                            className="inline-flex items-center gap-1 font-semibold text-on-surface-variant hover:text-primary cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Retry</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenBreakdownModal(ev)}
                            className="inline-flex items-center gap-0.5 font-semibold text-primary hover:underline cursor-pointer"
                          >
                            <span>Full Breakdown</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* 15-Minute Mock Session Card */}
          <section className="rounded-xl border border-outline bg-surface-low p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#F5A623]/15 flex items-center justify-center shrink-0 text-primary">
                <Timer className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-primary uppercase tracking-wider font-semibold">
                  Rapid Assessment
                </span>
                <h3 className="font-display font-bold text-lg text-on-surface mt-0.5">
                  15-Minute Mock Session
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Simulate a timed {activeRole.shortLabel} interview cycle with 3 rubric-graded
                  prompts.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenMockSessionModal}
              className="w-full py-3 px-4 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start 15-Minute Mock Session</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
