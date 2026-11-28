import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FolderKanban,
  Lock,
  PlayCircle,
  RefreshCw,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';
import { AppState, RoadmapDeliverable } from '../types/skillora';
import { computeRoleMetrics, getRoleById } from '../data/rolesData';
import { downloadRoadmapChecklist } from '../utils/analyzer';
import { SafeImage } from './BrandMark';

interface RoadmapViewProps {
  state: AppState;
  onToggleDeliverable: (deliverableId: string, xp: number, title: string) => void;
  onOpenDeliverableModal: (deliverable: RoadmapDeliverable) => void;
  onShowToast: (title: string, desc: string) => void;
}

export function RoadmapView({
  state,
  onToggleDeliverable,
  onOpenDeliverableModal,
  onShowToast,
}: RoadmapViewProps) {
  const activeRole = getRoleById(state.activeRoleId);
  const metrics = computeRoleMetrics(activeRole, state);

  const lvl1 = activeRole.deliverables.filter((d) => d.level === 1);
  const lvl2 = activeRole.deliverables.filter((d) => d.level === 2);
  const lvl3 = activeRole.deliverables.filter((d) => d.level === 3);

  const lvl1Done = lvl1.filter((d) => state.completedDeliverables[d.id]).length;
  const lvl2Done = lvl2.filter((d) => state.completedDeliverables[d.id]).length;
  const lvl3Done = lvl3.filter((d) => state.completedDeliverables[d.id]).length;

  const lvl1Pct = Math.round((lvl1Done / Math.max(1, lvl1.length)) * 100);
  const lvl2Pct = Math.round((lvl2Done / Math.max(1, lvl2.length)) * 100);
  const lvl3Unlocked = lvl2Done >= lvl2.length;

  const defaultLevel: 1 | 2 | 3 = lvl1Pct < 100 ? 1 : !lvl3Unlocked ? 2 : 3;
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(defaultLevel);
  const [syncing, setSyncing] = useState(false);

  const currentDeliverables = useMemo(() => {
    return activeRole.deliverables.filter((d) => d.level === selectedLevel);
  }, [activeRole.deliverables, selectedLevel]);

  const nextIncomplete =
    activeRole.deliverables.find((d) => !state.completedDeliverables[d.id]) ??
    activeRole.deliverables[0];

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      onShowToast(
        'Roadmap Synced',
        `Verified ${metrics.completedCount} of ${metrics.totalDeliverables} deliverables (${metrics.xpEarned} XP).`
      );
    }, 550);
  };

  const handleDownloadChecklist = () => {
    downloadRoadmapChecklist(activeRole, state.completedDeliverables);
    onShowToast(
      'Checklist Generated',
      `Downloaded ${activeRole.shortLabel} verified progress checklist (.md).`
    );
  };

  const levelHeading =
    selectedLevel === 1
      ? 'Level 01: Core Basics'
      : selectedLevel === 2
        ? 'Level 02: Production Patterns'
        : 'Level 03: Architecture & Scale';

  const currentStageNum = lvl1Pct < 100 ? 1 : !lvl3Unlocked ? 2 : 3;

  return (
    <div className="space-y-6">
      {/* Top 2-Column Split on Desktop: Track Progress Hero + Concrete Portfolio Deliverable */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Track Header & Overall Progress Hero */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div
            className="absolute -right-12 -top-12 w-40 h-40 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary uppercase tracking-wider font-semibold">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Target Track
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-on-surface-variant">
                <BadgeCheck className="w-4 h-4 text-primary" />
                <span>Production Standard</span>
              </span>
            </div>

            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-on-surface">
                {activeRole.name}
              </h1>
              <p className="text-sm text-on-surface-variant mt-0.5">{activeRole.jobCountLabel}</p>
            </div>

            {/* Live Radial & Metric Summary Box */}
            <div className="p-3.5 rounded-xl bg-surface-low border border-outline flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-surface-highest"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    />
                    <path
                      className="text-[#F5A623] transition-all duration-500"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray={`${metrics.roadmapPct}, 100`}
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    />
                  </svg>
                  <span className="absolute font-mono text-xs font-bold text-primary tabular-nums">
                    {metrics.roadmapPct}%
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="font-display font-semibold text-sm sm:text-base text-on-surface tabular-nums">
                    Stage {currentStageNum} of 3 Active
                  </span>
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    {metrics.completedCount} of {metrics.totalDeliverables} Deliverables shipped ·{' '}
                    <span className="text-primary font-semibold">{metrics.xpEarned} XP</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSync}
                title="Sync live audit status"
                aria-label="Sync live audit status"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-high text-secondary hover:text-primary transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin text-primary' : ''}`} />
              </button>
            </div>
          </div>

          {/* Milestone Progression Stages / Level Selector Tabs */}
          <div className="mt-5 pt-4 border-t border-outline space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                Milestone Trajectory
              </span>
              <span className="text-xs text-primary font-medium">Auto-Saved</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {/* LVL 01 */}
              <button
                type="button"
                onClick={() => setSelectedLevel(1)}
                className={`flex flex-col p-3 rounded-xl text-left transition-all cursor-pointer border ${
                  selectedLevel === 1
                    ? 'bg-surface-high border-[#F5A623] shadow-sm'
                    : 'bg-surface-low border-outline hover:bg-surface-high'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-mono text-[11px] font-bold text-on-surface-variant">
                    LVL 01
                  </span>
                  <CheckCircle2
                    className={`w-4 h-4 ${lvl1Pct === 100 ? 'text-tertiary' : 'text-primary'}`}
                  />
                </div>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface truncate">
                  Core Basics
                </span>
                <span className="font-mono text-[11px] text-tertiary mt-1 tabular-nums">
                  {lvl1Pct}% Done
                </span>
              </button>

              {/* LVL 02 */}
              <button
                type="button"
                onClick={() => setSelectedLevel(2)}
                className={`flex flex-col p-3 rounded-xl text-left transition-all cursor-pointer border ${
                  selectedLevel === 2
                    ? 'bg-surface-high border-[#F5A623] shadow-sm'
                    : 'bg-surface-low border-outline hover:bg-surface-high'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-mono text-[11px] font-bold text-primary">LVL 02</span>
                  <PlayCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface truncate">
                  Production
                </span>
                <span className="font-mono text-[11px] text-primary mt-1 tabular-nums">
                  {lvl2Pct}% Done
                </span>
              </button>

              {/* LVL 03 */}
              <button
                type="button"
                onClick={() => setSelectedLevel(3)}
                className={`flex flex-col p-3 rounded-xl text-left transition-all cursor-pointer border ${
                  selectedLevel === 3
                    ? 'bg-surface-high border-[#F5A623] shadow-sm'
                    : 'bg-surface-low border-outline hover:bg-surface-high'
                } ${!lvl3Unlocked && selectedLevel !== 3 ? 'opacity-80' : ''}`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-mono text-[11px] font-bold text-on-surface-variant">
                    LVL 03
                  </span>
                  {lvl3Unlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  ) : (
                    <Lock className="w-4 h-4 text-on-surface-variant" />
                  )}
                </div>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface truncate">
                  Architecture
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant mt-1 tabular-nums">
                  {lvl3Unlocked ? `${lvl3Done}/${lvl3.length} Done` : 'Preview'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Concrete Portfolio Deliverable Feature Card */}
        <section className="lg:col-span-5 rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-lg flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F5A623] text-[#1a1200] flex items-center justify-center shrink-0">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm sm:text-base text-primary">
                Concrete Portfolio Deliverable
              </h2>
              <p className="text-xs text-on-surface-variant">Recruiter-ready demonstration</p>
            </div>
          </div>

          <div className="relative w-full h-36 rounded-lg overflow-hidden bg-surface-lowest border border-outline">
            <SafeImage
              src="/src/assets/images/roadmap_sandbox_preview_1795884595669.jpg"
              alt="Interactive component sandbox and test runner output on dark monitor"
              className="w-full h-full object-cover opacity-85"
              fallbackTitle="Live Component Sandbox Demo"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
              <span className="font-medium">Live Component Sandbox Demo</span>
              <BadgeCheck className="w-4 h-4 text-[#f5a623]" />
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm text-on-surface leading-relaxed">
              Zero generic fluff — every roadmap step links to a concrete portfolio deliverable you
              can demo directly to tech recruiters.
            </p>
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <Check className="w-4 h-4 text-tertiary shrink-0" />
              <span>Automatic GitHub PR checklist export included</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => nextIncomplete && onOpenDeliverableModal(nextIncomplete)}
              className="w-full py-3 px-4 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              <span>Start Next Deliverable</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadChecklist}
              className="w-full py-2.5 px-4 rounded-lg bg-surface-high hover:bg-surface-highest text-on-surface font-display font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-secondary" />
              <span>Download Verified Progress Checklist</span>
            </button>
          </div>
        </section>
      </div>

      {/* Selected Level Deliverables List */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between px-0.5">
          <div>
            <h2 className="font-display font-bold text-lg text-on-surface">{levelHeading}</h2>
            {selectedLevel === 3 && !lvl3Unlocked && (
              <p className="text-xs text-on-surface-variant">
                Complete Level 02 deliverables to unlock full Architecture readiness status.
              </p>
            )}
          </div>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            {currentDeliverables.length} Items
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentDeliverables.map((deliv, index) => {
            const checked = Boolean(state.completedDeliverables[deliv.id]);
            const isInProgress = !checked && index === 0;

            return (
              <article
                key={deliv.id}
                className={`rounded-xl border border-outline p-5 flex flex-col justify-between transition-colors ${
                  checked
                    ? 'bg-surface-container/75'
                    : 'bg-surface-container hover:border-primary/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={`Mark "${deliv.title}" as ${checked ? 'incomplete' : 'completed'}`}
                    onClick={() => onToggleDeliverable(deliv.id, deliv.xp, deliv.title)}
                    className={`mt-0.5 w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#F5A623] text-[#1a1200]'
                        : 'bg-surface-high border border-outline hover:border-primary'
                    }`}
                  >
                    {checked && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onOpenDeliverableModal(deliv)}
                      className={`text-left font-display font-semibold text-base leading-snug transition-colors cursor-pointer ${
                        checked
                          ? 'text-secondary line-through'
                          : 'text-on-surface hover:text-primary'
                      }`}
                    >
                      {deliv.title}
                    </button>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                      {deliv.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-outline/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 font-mono font-semibold ${
                        checked
                          ? 'text-tertiary'
                          : isInProgress
                            ? 'text-primary'
                            : 'text-on-surface-variant'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : isInProgress ? (
                        <Clock className="w-3.5 h-3.5" />
                      ) : (
                        <PlayCircle className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {checked ? 'Completed' : isInProgress ? 'In Progress' : 'Up Next'}
                      </span>
                    </span>
                    <span className="text-on-surface-variant">· {deliv.estimateLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDeliverableModal(deliv)}
                    className="inline-flex items-center gap-1 font-mono font-semibold text-primary hover:underline cursor-pointer tabular-nums"
                  >
                    <span>{deliv.prLabel ?? `+${deliv.xp} XP`}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
