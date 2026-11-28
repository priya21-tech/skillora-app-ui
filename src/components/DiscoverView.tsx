import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileUp,
  Flag,
  Lightbulb,
  Network,
  PlayCircle,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { AppRoute, AppState, RoleId } from '../types/skillora';
import { computeRoleMetrics, getRoleById, ROLE_TRACKS } from '../data/rolesData';
import { SafeImage } from './BrandMark';

interface DiscoverViewProps {
  state: AppState;
  onSelectRole: (roleId: RoleId) => void;
  onNavigate: (route: Exclude<AppRoute, 'landing'>) => void;
  onOpenProfileModal: () => void;
}

export function DiscoverView({
  state,
  onSelectRole,
  onNavigate,
  onOpenProfileModal,
}: DiscoverViewProps) {
  const activeRole = getRoleById(state.activeRoleId);
  const metrics = computeRoleMetrics(activeRole, state);

  const circumference = 2 * Math.PI * 28; // ~175.9
  const dashOffset = circumference - (metrics.readinessScore / 100) * circumference;

  const hasResumeOrJd = Boolean(
    state.resumeTextByRole[activeRole.id] || state.jdTextByRole[activeRole.id]
  );
  const hasEvaluations = metrics.roleEvaluations.length > 0;

  const steps = [
    {
      num: '01',
      title: 'Build Your Profile',
      desc: 'Declare your career trajectory, core framework experience, and target tech tier.',
      status: state.profile.signedIn ? 'Completed' : 'Active',
      active: !state.profile.signedIn,
      onClick: onOpenProfileModal,
    },
    {
      num: '02',
      title: 'Upload & Compare',
      desc: 'Cross-reference your resume bullets against current tier-1 job specifications.',
      status: hasResumeOrJd ? 'Synced' : 'Active',
      active: !hasResumeOrJd,
      onClick: () => onNavigate('audit'),
    },
    {
      num: '03',
      title: 'Audit Skill Gaps',
      desc: 'Receive surgical feedback on syntax, system scale, and architectural omissions.',
      status: metrics.missingCount > 0 ? `${metrics.missingCount} Gaps` : 'Reviewed',
      active: false,
      onClick: () => onNavigate('audit'),
    },
    {
      num: '04',
      title: 'Execute & Rehearse',
      desc: 'Engage with targeted technical mock interviews with instant local rubric scoring.',
      status: hasEvaluations ? `${metrics.masteredCount} Mastered` : 'Ready',
      active: false,
      onClick: () => onNavigate('interview'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 2-Column Responsive Split: Hero Readiness + Direct Actions & Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Hero Welcome & Dial Card */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-lg flex flex-col justify-between">
          <div
            className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-primary-container/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
                Real-Time Benchmark
              </span>
              <button
                type="button"
                aria-label="Edit Target Role & Profile"
                onClick={onOpenProfileModal}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-high transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-on-surface tracking-tight text-balance">
                Know exactly where you stand before you apply.
              </h1>
              <p className="text-sm text-on-surface-variant">
                Automated skill gap telemetry calibrated against live senior engineer scorecards.
              </p>
            </div>

            {/* Dial & Metrics Panel */}
            <div className="rounded-xl bg-surface-high p-4 flex items-center justify-between gap-4 border border-outline">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                  <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                    <circle
                      className="text-surface-highest"
                      cx="32"
                      cy="32"
                      fill="transparent"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="5"
                    />
                    <circle
                      className="text-[#F5A623] transition-all duration-500"
                      cx="32"
                      cy="32"
                      fill="transparent"
                      r="28"
                      stroke="currentColor"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      strokeWidth="5"
                    />
                  </svg>
                  <div className="absolute flex items-baseline justify-center font-mono font-bold text-lg text-on-surface tabular-nums">
                    {metrics.readinessScore}
                    <span className="text-xs text-primary ml-0.5">%</span>
                  </div>
                </div>

                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                    Overall Readiness
                  </span>
                  <span className="font-display font-semibold text-base sm:text-lg text-on-surface truncate">
                    {activeRole.name}
                  </span>
                  <span className="text-xs text-primary inline-flex items-center gap-1.5 mt-0.5 tabular-nums">
                    <Flag className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {metrics.completedCount} of {metrics.totalDeliverables} Deliverables shipped
                    </span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Open Skill Gap Audit"
                onClick={() => onNavigate('audit')}
                className="w-11 h-11 rounded-full bg-surface-highest hover:bg-[#F5A623] hover:text-[#1a1200] text-on-surface flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Direct Actions Bar */}
          <div className="mt-5 pt-4 border-t border-outline space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                Direct Actions
              </span>
              <span className="text-xs text-secondary">Ready to test</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('audit')}
                className="flex flex-col items-center text-center p-3 rounded-xl bg-surface-low hover:bg-surface-high border border-outline transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-[#F5A623] text-[#1a1200] flex items-center justify-center mb-2">
                  <FileUp className="w-5 h-5" />
                </span>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface leading-tight">
                  Audit Resume
                </span>
                <span className="text-[11px] text-on-surface-variant mt-0.5">Instant check</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('interview')}
                className="flex flex-col items-center text-center p-3 rounded-xl bg-surface-low hover:bg-surface-high border border-outline transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-surface-highest text-tertiary flex items-center justify-center mb-2">
                  <PlayCircle className="w-5 h-5" />
                </span>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface leading-tight">
                  Mock Session
                </span>
                <span className="text-[11px] text-on-surface-variant mt-0.5">Rubric mock</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="flex flex-col items-center text-center p-3 rounded-xl bg-surface-low hover:bg-surface-high border border-outline transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-surface-highest text-secondary flex items-center justify-center mb-2">
                  <Network className="w-5 h-5" />
                </span>
                <span className="font-display font-semibold text-xs sm:text-sm text-on-surface leading-tight">
                  Role Tracks
                </span>
                <span className="text-[11px] text-on-surface-variant mt-0.5">8 Available</span>
              </button>
            </div>
          </div>
        </section>

        {/* Skillora Readiness Studio summary card */}
        <section className="lg:col-span-5 rounded-xl border border-outline bg-surface-container p-5 sm:p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] text-primary uppercase tracking-wider font-semibold">
                Ecosystem Studio
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-on-surface mt-0.5">
                Skillora Studio
              </h2>
            </div>
            <span className="p-2.5 rounded-lg bg-surface-high text-primary">
              <Cpu className="w-5 h-5" />
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-high text-center">
              <span className="font-display font-bold text-2xl text-primary tabular-nums leading-none">
                8
              </span>
              <span className="text-[11px] text-on-surface-variant mt-1.5">Target Roles</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-high text-center">
              <span className="font-display font-bold text-2xl text-primary tabular-nums leading-none">
                40
              </span>
              <span className="text-[11px] text-on-surface-variant mt-1.5">Role Prompts</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-high text-center">
              <span className="font-display font-bold text-2xl text-primary tabular-nums leading-none">
                3
              </span>
              <span className="text-[11px] text-on-surface-variant mt-1.5">Key Pillars</span>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden h-32 bg-surface-lowest border border-outline">
            <SafeImage
              src="/src/assets/images/studio_terminal_backdrop_1795884594790.jpg"
              alt="Skillora dark engineering benchmark workspace"
              className="w-full h-full object-cover opacity-55"
              fallbackTitle="Industry Benchmark Synced"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
              <span className="font-medium">Industry Benchmark Calibrated</span>
              <span className="font-mono text-[#ffc880]">{activeRole.shortLabel}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('audit')}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Get Started Now</span>
            <Zap className="w-4 h-4 fill-current" />
          </button>
        </section>
      </div>

      {/* Active Target Track Selector */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
            Active Target Track
          </span>
          <span className="text-xs font-medium text-primary">Select to recalibrate</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {ROLE_TRACKS.map((role) => {
            const active = role.id === activeRole.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => onSelectRole(role.id)}
                className={`shrink-0 px-4 py-2 rounded-full font-display font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#F5A623] text-[#1a1200] font-bold shadow-sm'
                    : 'bg-surface-container border border-outline text-on-surface-variant hover:text-on-surface hover:bg-surface-high'
                }`}
              >
                {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{role.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4-Step Preparation Protocol */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <div>
            <h2 className="font-display font-bold text-lg text-on-surface">
              The Preparation Protocol
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              4 continuous stages to job offer assurance
            </p>
          </div>
          <span className="font-mono text-xs text-primary font-semibold">Stages 1–4</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {steps.map((step) => (
            <button
              key={step.num}
              type="button"
              onClick={step.onClick}
              className="text-left rounded-xl border border-outline bg-surface-container hover:bg-surface-high p-4 flex gap-3.5 items-start transition-colors cursor-pointer"
            >
              <div
                className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                  step.active
                    ? 'bg-[#F5A623] text-[#1a1200]'
                    : 'bg-surface-highest text-primary'
                }`}
              >
                {step.num}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display font-semibold text-sm sm:text-base text-on-surface truncate">
                    {step.title}
                  </span>
                  <span className="text-xs font-medium text-primary shrink-0">{step.status}</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Weekly Insight Prompt Box */}
      <section className="rounded-xl border border-outline bg-surface-container p-4 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-full bg-[#F5A623]/15 flex items-center justify-center text-primary shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <p className="text-xs sm:text-sm text-on-surface leading-relaxed">
          <strong className="text-primary font-semibold">Role insight:</strong>{' '}
          {activeRole.weeklyInsight}
        </p>
      </section>
    </div>
  );
}
