import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardPaste,
  FileUp,
  Route,
  SlidersHorizontal,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { AppRoute, AppState, CompetencyStatus } from '../types/skillora';
import { computeRoleMetrics, getRoleById } from '../data/rolesData';

interface AuditViewProps {
  state: AppState;
  onNavigate: (route: Exclude<AppRoute, 'landing'>) => void;
  onOpenCalibrationModal: (initialTab: 'resume' | 'jd') => void;
  onAdjustCompetencyScore: (competencyId: string, score: number) => void;
}

export function AuditView({
  state,
  onNavigate,
  onOpenCalibrationModal,
  onAdjustCompetencyScore,
}: AuditViewProps) {
  const [filter, setFilter] = useState<'all' | CompetencyStatus>('all');
  const [editingCompId, setEditingCompId] = useState<string | null>(null);

  const activeRole = getRoleById(state.activeRoleId);
  const metrics = computeRoleMetrics(activeRole, state);

  const visibleCompetencies =
    filter === 'all'
      ? metrics.competencies
      : metrics.competencies.filter((c) => c.status === filter);

  const uploadedFileName = state.resumeFileNameByRole[activeRole.id];
  const hasCustomJd = Boolean(state.jdTextByRole[activeRole.id]);

  return (
    <div className="space-y-6">
      {/* Top 2-Column Responsive Grid: Role Benchmark Card + Resume & JD Calibration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Target Role Header Card */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div
            className="absolute -right-10 -top-10 w-36 h-36 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-surface-high text-primary">
                  <Terminal className="w-4 h-4" />
                </span>
                <span className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
                  Target Benchmark
                </span>
              </div>
              <span className="font-mono text-xs text-on-surface-variant">
                Live Audit · {metrics.competencies.length} Metrics
              </span>
            </div>

            <h1 className="font-display font-bold text-2xl sm:text-3xl text-on-surface mb-2">
              {activeRole.name}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
              {activeRole.benchmarkSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-outline">
            <div className="bg-surface-low rounded-lg p-3.5 border border-outline">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wide block">
                Readiness Fit
              </span>
              <div className="flex items-baseline gap-1.5 mt-1 tabular-nums">
                <span className="font-display font-bold text-2xl sm:text-3xl text-primary">
                  {metrics.readinessScore}%
                </span>
                <span className="text-xs text-on-surface-variant">
                  / {metrics.targetScore}% target
                </span>
              </div>
            </div>

            <div className="bg-surface-low rounded-lg p-3.5 border border-outline">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wide block">
                Audit Status
              </span>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F5A623]/20 text-primary shrink-0">
                  <TrendingUp className="w-3.5 h-3.5" />
                </span>
                <span className="font-display font-semibold text-sm sm:text-base text-on-surface tabular-nums">
                  {metrics.missingCount + metrics.partialCount} Gaps to Close
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Resume & Job Description Recalibration */}
        <section className="lg:col-span-5 rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-surface-high flex items-center justify-center text-primary shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display font-semibold text-base text-on-surface truncate">
                    Resume &amp; JD Calibration
                  </h2>
                  <span className="font-mono text-[11px] text-primary font-semibold uppercase tracking-wider shrink-0">
                    {uploadedFileName || hasCustomJd ? 'Calibrated' : 'Sync Ready'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Upload resume (PDF/DOCX/TXT) or paste a target Job Description to re-calibrate
                  benchmark scores against real keyword evidence.
                </p>
              </div>
            </div>

            {(uploadedFileName || hasCustomJd) && (
              <div className="mt-4 p-3 rounded-lg bg-surface-high text-xs text-on-surface-variant space-y-1">
                {uploadedFileName && (
                  <div className="flex items-center justify-between">
                    <span>Resume loaded:</span>
                    <span className="font-mono text-on-surface truncate max-w-[180px]">
                      {uploadedFileName}
                    </span>
                  </div>
                )}
                {hasCustomJd && (
                  <div className="flex items-center justify-between">
                    <span>Target JD:</span>
                    <span className="font-mono text-primary">Matched against role</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => onOpenCalibrationModal('resume')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-surface-high hover:bg-surface-highest text-on-surface font-display font-semibold text-xs sm:text-sm transition-colors active:scale-[0.98] cursor-pointer"
            >
              <FileUp className="w-4 h-4 text-primary shrink-0" />
              <span className="whitespace-nowrap">Upload Resume</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCalibrationModal('jd')}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-surface-high hover:bg-surface-highest text-on-surface font-display font-semibold text-xs sm:text-sm transition-colors active:scale-[0.98] cursor-pointer"
            >
              <ClipboardPaste className="w-4 h-4 text-primary shrink-0" />
              <span className="whitespace-nowrap">Paste Target JD</span>
            </button>
          </div>
        </section>
      </div>

      {/* Competency Audit Section */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-on-surface">Competency Audit</h2>
            <p className="text-xs text-on-surface-variant">
              Click any skill card to fine-tune self-assessed proficiency
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {(
              [
                { id: 'all', label: `All (${metrics.competencies.length})` },
                { id: 'matched', label: `Matched (${metrics.matchedCount})` },
                { id: 'partial', label: `Partial (${metrics.partialCount})` },
                { id: 'missing', label: `Missing (${metrics.missingCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full font-display font-semibold text-xs transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F5A623] text-[#1a1200] shadow-sm'
                      : 'bg-surface-container border border-outline text-secondary hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Competency Cards Grid */}
        {visibleCompetencies.length === 0 ? (
          <div className="rounded-xl border border-outline bg-surface-container p-8 text-center">
            <p className="font-display font-semibold text-base text-on-surface mb-1">
              No competencies in this filter
            </p>
            <p className="text-sm text-on-surface-variant mb-4">
              Switch back to All to inspect every benchmarked skill for {activeRole.name}.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="px-4 py-2 rounded-lg bg-[#F5A623] text-[#1a1200] font-display font-bold text-xs cursor-pointer"
            >
              Show All Competencies
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleCompetencies.map((comp) => {
              const delta = comp.currentScore - comp.targetScore;
              const isEditing = editingCompId === comp.id;
              const isMissing = comp.status === 'missing';
              const isMatched = comp.status === 'matched';

              return (
                <article
                  key={comp.id}
                  className="rounded-xl border border-outline bg-surface-container p-4 flex flex-col justify-between transition-colors hover:border-primary/35"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-semibold text-base text-on-surface truncate">
                            {comp.name}
                          </h3>
                          <span
                            className={`text-[11px] font-mono font-semibold ${
                              isMissing
                                ? 'text-error'
                                : isMatched
                                  ? 'text-primary'
                                  : 'text-on-surface-variant'
                            }`}
                          >
                            ·{' '}
                            {isMissing
                              ? 'High Gap'
                              : isMatched
                                ? delta >= 0
                                  ? 'Strong Match'
                                  : 'Matched'
                                : 'Partial'}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-0.5">{comp.category}</p>
                      </div>

                      <div className="text-right shrink-0 tabular-nums">
                        <span
                          className={`font-display font-bold text-base ${
                            isMissing ? 'text-error' : isMatched ? 'text-primary' : 'text-on-surface'
                          }`}
                        >
                          {comp.currentScore}%
                        </span>
                        <span className="text-[11px] text-on-surface-variant block">
                          Target {comp.targetScore}%
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 w-full bg-surface-lowest h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isMissing ? 'bg-error' : 'bg-[#F5A623]'
                        }`}
                        style={{ width: `${comp.currentScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-outline/60 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 min-w-0 truncate ${
                          isMissing ? 'text-error font-medium' : 'text-on-surface-variant'
                        }`}
                      >
                        {isMissing ? (
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        ) : isMatched && delta >= 0 ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        ) : null}
                        <span className="truncate">{comp.summary}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setEditingCompId(isEditing ? null : comp.id)}
                        className={`font-mono text-[11px] font-semibold shrink-0 hover:underline cursor-pointer tabular-nums ${
                          isMissing ? 'text-error' : 'text-primary'
                        }`}
                      >
                        {delta >= 0
                          ? `+${delta}% Above`
                          : isMissing
                            ? `${delta}% Missing`
                            : `${delta}% Gap`}
                      </button>
                    </div>

                    {isEditing && (
                      <div className="pt-1 flex items-center gap-3">
                        <input
                          type="range"
                          min={10}
                          max={100}
                          value={comp.currentScore}
                          aria-label={`Adjust proficiency for ${comp.name}`}
                          onChange={(e) =>
                            onAdjustCompetencyScore(comp.id, Number(e.target.value))
                          }
                          className="w-full accent-[#F5A623] cursor-pointer"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingCompId(null)}
                          className="text-xs font-semibold text-primary shrink-0 cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Target Path Ready Banner */}
      <section className="rounded-xl border border-outline bg-surface-high p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-[#F5A623] text-[#1a1200] shrink-0">
              <Route className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-on-surface">
                Target Path Ready
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5 max-w-2xl">
                Follow ordered milestones and concrete portfolio deliverables targeted at your{' '}
                {activeRole.name} skill gaps.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="w-full md:w-auto py-3 px-6 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_4px_16px_rgba(245,166,35,0.25)] flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Prepare for {activeRole.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
