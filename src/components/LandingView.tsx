import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileText,
  MessageSquare,
  Moon,
  Sun,
  Target,
  Zap,
} from 'lucide-react';
import { AppRoute, AppState, RoleId } from '../types/skillora';
import { computeRoleMetrics, getRoleById, ROLE_TRACKS } from '../data/rolesData';
import { BrandMark, SafeImage } from './BrandMark';

interface LandingViewProps {
  state: AppState;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectRole: (roleId: RoleId) => void;
  onNavigateWorkspace: (route: Exclude<AppRoute, 'landing'>, roleId?: RoleId) => void;
  onOpenProfileModal: () => void;
}

export function LandingView({
  state,
  theme,
  onToggleTheme,
  onSelectRole,
  onNavigateWorkspace,
  onOpenProfileModal,
}: LandingViewProps) {
  const activeRole = getRoleById(state.activeRoleId);
  const metrics = computeRoleMetrics(activeRole, state);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-outline bg-surface/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-on-surface hover:opacity-90 transition-opacity"
          >
            <BrandMark size={30} />
            <span className="font-display font-bold text-lg tracking-tight">Skillora</span>
          </a>

          <nav
            aria-label="Landing Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-on-surface-variant"
          >
            <a
              href="#features"
              className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#target-roles"
              className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Target Roles
            </a>
            <a
              href="#benefits"
              className="hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Benefits
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigateWorkspace('discover')}
              className="px-4 py-2 rounded-lg bg-[#F5A623] hover:bg-[#ffc880] text-[#1a1200] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-primary tracking-wide mb-4">
                Career Readiness &amp; Skill Gap Platform
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight text-on-surface text-balance mb-6">
                Know exactly where you stand before you apply.
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl mb-8">
                Skillora compares your resume and profile against target job descriptions,
                highlights missing skills, builds a step-by-step learning roadmap, and prepares you
                with role-specific interview practice.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('discover')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-extrabold text-sm tracking-wide shadow-[0_6px_24px_rgba(245,166,35,0.28)] transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span className="border-b-2 border-[#1a1200]/70 pb-0.5">GET STARTED</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('audit')}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#F5A623]/70 text-on-surface hover:bg-surface-high font-display font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore</span>
                  <span className="w-6 h-6 rounded-full bg-[#F5A623] text-[#1a1200] inline-flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
                <p className="flex flex-wrap items-center gap-2">
                  <span>8 Technical &amp; Design Roles</span>
                  <span aria-hidden="true">·</span>
                  <span>PDF &amp; DOCX Resume Support</span>
                </p>
                <p>
                  <button
                    type="button"
                    onClick={onOpenProfileModal}
                    className="underline underline-offset-4 hover:text-primary transition-colors cursor-pointer"
                  >
                    {state.profile.signedIn
                      ? `Signed in as ${state.profile.fullName} — Edit Demo Profile`
                      : 'Already have a demo account? Sign in'}
                  </button>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[340px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-outline bg-surface-container shadow-2xl">
                <SafeImage
                  src="/src/assets/images/hero_workspace_desk_1795884594299.jpg"
                  alt="Study desk with brass lamp and laptop displaying architectural wireframes"
                  className="w-full h-full object-cover"
                  fallbackTitle="Sample Readiness Workspace"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                  <p className="text-xs font-semibold text-[#ffc880] mb-1">
                    Sample Readiness Snapshot
                  </p>
                  <p className="font-display font-bold text-lg sm:text-xl text-white mb-4">
                    {activeRole.name} · Structured Gap Audit
                  </p>
                  <div className="flex items-center gap-8 border-t border-white/15 pt-4">
                    <div>
                      <span className="block text-xs text-neutral-300">Readiness</span>
                      <span className="font-mono font-bold text-2xl text-[#f5a623] tabular-nums">
                        {metrics.readinessScore}%
                      </span>
                    </div>
                    <div className="h-9 w-px bg-white/15" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-neutral-300">Milestones</span>
                      <span className="font-display font-bold text-2xl text-white tabular-nums">
                        3 Stages
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Role Ticker Strip */}
        <section
          aria-label="Supported career roles"
          className="border-y border-[#F5A623]/25 bg-surface-low/80 py-4 overflow-hidden"
        >
          <div className="flex w-max animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 px-4">
                {ROLE_TRACKS.map((role) => {
                  const isActive = role.id === state.activeRoleId;
                  return (
                    <React.Fragment key={`${dup}-${role.id}`}>
                      <button
                        type="button"
                        onClick={() => onSelectRole(role.id)}
                        className={`text-sm font-display font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          isActive
                            ? 'text-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {role.name}
                      </button>
                      <span className="text-[#F5A623] text-xs" aria-hidden="true">
                        ◆
                      </span>
                    </React.Fragment>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* Core Platform Capabilities */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-primary mb-3">Core Platform Capabilities</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight text-on-surface text-balance">
              Every stage from resume upload to interview fluency in one workflow.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1 */}
            <div className="lg:col-span-7 rounded-2xl border border-outline bg-surface-container p-7 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-mono text-xs text-on-surface-variant">
                    PDF · DOCX · JD Matching
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-on-surface mb-3">
                  Resume &amp; Job Description Readiness Audit
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Upload your resume, paste any target job posting, and pick your target role.
                  Skillora breaks down overall readiness alongside resume-to-role alignment,
                  separating matched skills, partial matches, and high-priority missing gaps.
                </p>
              </div>
              <div className="pt-5 border-t border-outline flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-on-surface-variant">
                  Skill Readiness · Resume Readiness · Profile Completeness
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('audit')}
                  className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Try analysis flow</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="lg:col-span-5 rounded-2xl border border-outline bg-surface-container p-7 flex flex-col justify-between gap-8">
              <div>
                <div className="mb-6">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-on-surface mb-3">
                  Clear Skill Gap Analysis
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Inspect proficiency benchmarks by skill category so students and first-time
                  applicants know which fundamentals matter most before submitting applications.
                </p>
              </div>
              <div className="pt-5 border-t border-outline flex items-center justify-between text-xs text-on-surface-variant">
                <span>Matched · Partial · Missing status labels</span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('audit')}
                  className="font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                >
                  Open audit →
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="lg:col-span-5 rounded-2xl border border-outline bg-surface-container p-7 flex flex-col justify-between gap-8">
              <div>
                <div className="mb-6">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-on-surface mb-3">
                  Interactive Learning Roadmap
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Turn missing and partially matched skills into ordered Beginner, Intermediate, and
                  Advanced milestones with concrete project deliverables and progress saving.
                </p>
              </div>
              <div className="pt-5 border-t border-outline flex items-center justify-between text-xs text-on-surface-variant">
                <span>Local progress persistence across sessions</span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('roadmap')}
                  className="font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                >
                  Open roadmap →
                </button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="lg:col-span-7 rounded-2xl border border-outline bg-surface-container p-7 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <span className="font-mono text-xs text-on-surface-variant">
                    40 Curated Role Prompts
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-on-surface mb-3">
                  Role-Focused Interview Practice
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Practice structured written answers for your chosen target role with retained
                  drafts across questions, instant local rubric feedback on key technical concepts,
                  and clean retry sessions.
                </p>
              </div>
              <div className="pt-5 border-t border-outline flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-on-surface-variant">
                  Clearly labeled local rubric scoring across 8 role tracks
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('interview')}
                  className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Preview interview practice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* How Skillora Works */}
        <section
          id="how-it-works"
          className="border-t border-outline bg-surface-low/40 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold text-primary mb-3">How Skillora Works</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight text-on-surface text-balance">
                Four connected steps from profile setup to interview confidence.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: '01.',
                  title: 'Build Your Profile',
                  desc: 'Add your degree, graduation year, current technical skills, experience level, and target career role.',
                  action: onOpenProfileModal,
                },
                {
                  num: '02.',
                  title: 'Upload & Compare',
                  desc: 'Attach your PDF or DOCX resume and paste a real job description to evaluate role alignment.',
                  action: () => onNavigateWorkspace('audit'),
                },
                {
                  num: '03.',
                  title: 'Audit Skill Gaps',
                  desc: 'Inspect your readiness score, matched strengths, partial matches, and missing competencies.',
                  action: () => onNavigateWorkspace('audit'),
                },
                {
                  num: '04.',
                  title: 'Execute & Rehearse',
                  desc: 'Check off ordered roadmap deliverables and practice role-based technical interview prompts.',
                  action: () => onNavigateWorkspace('interview'),
                },
              ].map((step) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={step.action}
                  className="text-left border-t border-[#F5A623]/35 pt-5 group cursor-pointer"
                >
                  <span className="font-mono text-xs font-bold text-primary block mb-2.5">
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-lg text-on-surface group-hover:text-primary transition-colors mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{step.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Role-Specific Benchmarks */}
        <section id="target-roles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-primary mb-3">Role-Specific Benchmarks</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight text-on-surface text-balance mb-4">
                Tailored to the exact role you are preparing for.
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-8">
                Select any of the eight supported career tracks to inspect the core skills Skillora
                benchmarks across analysis, roadmaps, and interview sessions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROLE_TRACKS.map((role) => {
                  const selected = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => onSelectRole(role.id)}
                      className={`px-4 py-3.5 rounded-xl text-left font-display font-semibold text-sm transition-all cursor-pointer border ${
                        selected
                          ? 'bg-[#F5A623] text-[#1a1200] border-[#F5A623] shadow-sm'
                          : 'bg-surface-container text-on-surface border-outline hover:border-primary/40 hover:bg-surface-high'
                      }`}
                    >
                      {role.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-outline bg-surface-container p-6 sm:p-8 shadow-lg">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="text-xs font-medium text-on-surface-variant block mb-1">
                      Selected Track
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-on-surface">
                      {activeRole.name}
                    </h3>
                  </div>
                  <Target className="w-6 h-6 text-primary shrink-0" />
                </div>

                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-7">
                  {activeRole.benchmarkSummary}
                </p>

                <p className="text-xs font-semibold text-on-surface-variant mb-3">
                  Benchmarked Competencies ({activeRole.competencies.length})
                </p>

                <div className="divide-y divide-outline border-y border-outline mb-6">
                  {activeRole.competencies.slice(0, 5).map((comp) => (
                    <div
                      key={comp.id}
                      className="py-3.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-display font-bold text-on-surface">
                          {comp.name}
                        </span>
                        <span className="text-on-surface-variant ml-2 text-xs">
                          · {comp.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-primary tabular-nums shrink-0">
                        Target {comp.targetScore}%
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-on-surface-variant">
                    Includes {activeRole.prompts.length} role-specific interview prompts
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateWorkspace('audit', activeRole.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Prepare for {activeRole.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Students Choose Skillora + Studio Card */}
        <section
          id="benefits"
          className="border-t border-outline bg-surface-low/40 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-primary mb-3">
                  Why Students Choose Skillora
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight tracking-tight text-on-surface text-balance mb-8">
                  Replace guesswork with structured, measurable preparation.
                </h2>

                <ul className="space-y-4">
                  {[
                    'Honest readiness breakdown across skills, resume keywords, and profile completeness.',
                    'Zero generic fluff — every roadmap step links to a concrete portfolio deliverable.',
                    'Persistent local progress so you can track completed modules and interview answers over time.',
                    'Built with clean Dark and Light modes designed for long study sessions.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-on-surface-variant">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="relative">
                  <div
                    className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl bg-[#F5A623]"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-2xl border-2 border-[#F5A623] bg-surface-container overflow-hidden shadow-2xl">
                    <div className="bg-[#F5A623] px-6 py-3 flex items-center justify-between text-[#1a1200]">
                      <span className="font-display font-bold text-sm">
                        Skillora Readiness Studio
                      </span>
                      <span className="font-mono text-xs font-semibold">
                        8 Roles · Local Demo
                      </span>
                    </div>

                    <div className="p-6 sm:p-8">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-on-surface mb-2">
                        Ready to benchmark your career profile?
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed mb-7">
                        Create a local demo account or step directly into the Skillora workspace to
                        upload a resume, analyze a job description, and generate your roadmap.
                      </p>

                      <div className="grid grid-cols-3 gap-4 border-y border-outline py-5 mb-7">
                        <div>
                          <span className="font-display font-extrabold text-2xl text-primary tabular-nums block">
                            8
                          </span>
                          <span className="text-xs text-on-surface-variant">Target Roles</span>
                        </div>
                        <div>
                          <span className="font-display font-extrabold text-2xl text-primary tabular-nums block">
                            40
                          </span>
                          <span className="text-xs text-on-surface-variant">Practice Prompts</span>
                        </div>
                        <div>
                          <span className="font-display font-extrabold text-2xl text-primary tabular-nums block">
                            3
                          </span>
                          <span className="text-xs text-on-surface-variant">Readiness Pillars</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigateWorkspace('discover')}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-extrabold text-sm cursor-pointer"
                        >
                          <Zap className="w-4 h-4 fill-current" />
                          <span>GET STARTED</span>
                        </button>
                        <button
                          type="button"
                          onClick={onOpenProfileModal}
                          className="px-5 py-3 rounded-lg border border-primary/50 text-on-surface hover:bg-surface-high font-display font-semibold text-sm transition-colors cursor-pointer"
                        >
                          Sign In
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline bg-surface py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <BrandMark size={26} />
              <span className="font-display font-bold text-base text-on-surface">Skillora</span>
            </div>
            <p className="text-xs text-on-surface-variant">
              © 2026 Skillora. Interactive frontend workspace with local storage persistence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-on-surface-variant">
            <a href="#features" className="hover:text-on-surface transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-on-surface transition-colors">
              How It Works
            </a>
            <a href="#target-roles" className="hover:text-on-surface transition-colors">
              Target Roles
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-on-surface transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenProfileModal}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
