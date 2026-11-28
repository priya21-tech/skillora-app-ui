import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  FileUp,
  Moon,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import {
  AppState,
  EvaluatedPractice,
  RoadmapDeliverable,
  RoleId,
  UserProfile,
} from '../types/skillora';
import { getRoleById, ROLE_TRACKS } from '../data/rolesData';
import { evaluateInterviewAnswer, extractTextFromResumeFile } from '../utils/analyzer';

/* 1. Profile & Demo Account Modal */
export function ProfileModal({
  open,
  profile,
  activeRoleId,
  theme,
  onToggleTheme,
  onSaveProfile,
  onResetDemo,
  onClose,
}: {
  open: boolean;
  profile: UserProfile;
  activeRoleId: RoleId;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSaveProfile: (profile: UserProfile, roleId: RoleId) => void;
  onResetDemo: () => void;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [degree, setDegree] = useState(profile.degree);
  const [graduationYear, setGraduationYear] = useState(profile.graduationYear);
  const [experienceLevel, setExperienceLevel] = useState(profile.experienceLevel);
  const [skillsInput, setSkillsInput] = useState(profile.customSkills.join(', '));
  const [roleId, setRoleId] = useState<RoleId>(activeRoleId);

  useEffect(() => {
    if (open) {
      setFullName(profile.fullName);
      setDegree(profile.degree);
      setGraduationYear(profile.graduationYear);
      setExperienceLevel(profile.experienceLevel);
      setSkillsInput(profile.customSkills.join(', '));
      setRoleId(activeRoleId);
    }
  }, [open, profile, activeRoleId]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onSaveProfile(
      {
        fullName: fullName.trim() || 'Jordan Lee',
        degree: degree.trim() || 'B.S. Computer Science',
        graduationYear: graduationYear.trim() || '2026',
        experienceLevel,
        customSkills: parsedSkills,
        signedIn: true,
      },
      roleId
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface-container shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline flex items-center justify-between">
          <div>
            <h2 id="profile-modal-title" className="font-display font-bold text-lg text-on-surface">
              Local Demo Profile &amp; Preferences
            </h2>
            <p className="text-xs text-on-surface-variant">
              Saved locally in your browser across sessions
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-high cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block text-xs font-medium text-on-surface-variant">
              Full Name
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />
            </label>

            <label className="block text-xs font-medium text-on-surface-variant">
              Target Role
              <select
                value={roleId}
                onChange={(e) => setRoleId(e.target.value as RoleId)}
                className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              >
                {ROLE_TRACKS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <label className="sm:col-span-2 block text-xs font-medium text-on-surface-variant">
              Degree / Major
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />
            </label>

            <label className="block text-xs font-medium text-on-surface-variant">
              Grad Year
              <input
                type="text"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-on-surface-variant">
            Experience Level
            <select
              value={experienceLevel}
              onChange={(e) =>
                setExperienceLevel(e.target.value as UserProfile['experienceLevel'])
              }
              className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
            >
              <option value="Student / Intern">Student / Intern</option>
              <option value="Junior (0-2 yrs)">Junior (0-2 yrs)</option>
              <option value="Mid-Level (2-5 yrs)">Mid-Level (2-5 yrs)</option>
            </select>
          </label>

          <label className="block text-xs font-medium text-on-surface-variant">
            Current Technical Skills (comma-separated)
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="mt-1.5 w-full rounded-lg bg-surface-low border border-outline px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
            />
          </label>

          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-low border border-outline">
            <div className="text-xs">
              <span className="font-semibold text-on-surface block">Appearance Theme</span>
              <span className="text-on-surface-variant">
                Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-high text-xs font-semibold text-on-surface hover:text-primary cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? 'Switch Light' : 'Switch Dark'}</span>
            </button>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 text-xs text-error hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Progress</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-surface-high text-sm font-medium text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 2. Resume & Job Description Calibration Modal */
export function CalibrationModal({
  open,
  initialTab,
  state,
  onApplyCalibration,
  onClose,
}: {
  open: boolean;
  initialTab: 'resume' | 'jd';
  state: AppState;
  onApplyCalibration: (resumeText: string, fileName: string, jdText: string) => void;
  onClose: () => void;
}) {
  const activeRole = getRoleById(state.activeRoleId);
  const [tab, setTab] = useState<'resume' | 'jd'>(initialTab);
  const [resumeText, setResumeText] = useState(
    state.resumeTextByRole[activeRole.id] ?? ''
  );
  const [fileName, setFileName] = useState(
    state.resumeFileNameByRole[activeRole.id] ?? ''
  );
  const [jdText, setJdText] = useState(state.jdTextByRole[activeRole.id] ?? '');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setResumeText(state.resumeTextByRole[activeRole.id] ?? '');
      setFileName(state.resumeFileNameByRole[activeRole.id] ?? '');
      setJdText(state.jdTextByRole[activeRole.id] ?? '');
    }
  }, [open, initialTab, activeRole.id]);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const extracted = await extractTextFromResumeFile(file);
    setFileName(file.name);
    setResumeText(extracted);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calibration-modal-title"
    >
      <div className="w-full max-w-xl rounded-2xl border border-outline bg-surface-container shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline flex items-center justify-between">
          <div>
            <h2
              id="calibration-modal-title"
              className="font-display font-bold text-lg text-on-surface"
            >
              Resume &amp; JD Calibration — {activeRole.shortLabel}
            </h2>
            <p className="text-xs text-on-surface-variant">
              Extract technical skills and recalculate benchmark fit locally
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-high cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex gap-2 p-1 rounded-xl bg-surface-low border border-outline">
            <button
              type="button"
              onClick={() => setTab('resume')}
              className={`flex-1 py-2 rounded-lg text-xs font-display font-semibold transition-colors cursor-pointer ${
                tab === 'resume'
                  ? 'bg-[#F5A623] text-[#1a1200]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              1. Resume Input
            </button>
            <button
              type="button"
              onClick={() => setTab('jd')}
              className={`flex-1 py-2 rounded-lg text-xs font-display font-semibold transition-colors cursor-pointer ${
                tab === 'jd'
                  ? 'bg-[#F5A623] text-[#1a1200]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              2. Target Job Description
            </button>
          </div>

          {tab === 'resume' ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-high hover:bg-surface-highest text-xs font-semibold text-on-surface cursor-pointer">
                  <FileUp className="w-4 h-4 text-primary" />
                  <span>{fileName ? `Loaded: ${fileName}` : 'Choose PDF / DOCX / TXT'}</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,.md"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setFileName(`sample-${activeRole.id}-resume.txt`);
                    setResumeText(activeRole.sampleResumeText);
                  }}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Load Sample {activeRole.shortLabel} Resume
                </button>
              </div>

              <textarea
                rows={7}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume bullets, skills, and project stack..."
                className="w-full rounded-xl bg-surface-low border border-outline p-3.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">
                  Paste target role requirements
                </span>
                <button
                  type="button"
                  onClick={() => setJdText(activeRole.sampleJobDescription)}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Load Sample {activeRole.shortLabel} JD
                </button>
              </div>

              <textarea
                rows={7}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste job posting responsibilities & required skills..."
                className="w-full rounded-xl bg-surface-low border border-outline p-3.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-high text-sm font-medium text-on-surface cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onApplyCalibration(
                  resumeText || activeRole.sampleResumeText,
                  fileName || 'pasted-resume.txt',
                  jdText || activeRole.sampleJobDescription
                );
                onClose();
              }}
              className="px-5 py-2 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
            >
              Run Gap Calibration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Deliverable Spec / PR Checklist Modal */
export function DeliverableModal({
  deliverable,
  completed,
  onToggleComplete,
  onClose,
}: {
  deliverable: RoadmapDeliverable | null;
  completed: boolean;
  onToggleComplete: () => void;
  onClose: () => void;
}) {
  if (!deliverable) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deliv-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface-container shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-primary uppercase font-semibold">
              Level 0{deliverable.level} Deliverable · +{deliverable.xp} XP
            </span>
            <h2 id="deliv-modal-title" className="font-display font-bold text-lg text-on-surface">
              {deliverable.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-high cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {deliverable.deliverableSummary}
          </p>

          <div className="rounded-xl bg-surface-low border border-outline p-4 space-y-2.5">
            <span className="font-mono text-xs text-primary font-semibold uppercase block">
              PR Verification Checklist
            </span>
            {deliverable.checklist.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-on-surface">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-high text-sm font-medium text-on-surface cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onToggleComplete();
                onClose();
              }}
              className="px-5 py-2 rounded-lg bg-[#F5A623] hover:bg-[#ffb955] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
            >
              {completed ? 'Mark as In Progress' : `Complete (+${deliverable.xp} XP)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Full Rubric Breakdown Modal */
export function BreakdownModal({
  evaluation,
  onClose,
}: {
  evaluation: EvaluatedPractice | null;
  onClose: () => void;
}) {
  if (!evaluation) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="breakdown-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface-container shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-primary font-semibold">
              {evaluation.promptNumber} · Score {evaluation.score}%
            </span>
            <h2
              id="breakdown-modal-title"
              className="font-display font-bold text-base sm:text-lg text-on-surface"
            >
              {evaluation.question}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-high cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="rounded-xl bg-surface-low border border-outline p-3.5 text-xs sm:text-sm text-on-surface-variant">
            <span className="font-semibold text-on-surface block mb-1">Your Submitted Draft</span>
            <p className="whitespace-pre-wrap leading-relaxed">{evaluation.answerText}</p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-emerald-400 font-semibold uppercase block">
              Covered Concepts ({evaluation.coveredConcepts.length})
            </span>
            {evaluation.coveredConcepts.length === 0 ? (
              <p className="text-xs text-on-surface-variant">None detected in this attempt.</p>
            ) : (
              evaluation.coveredConcepts.map((c) => (
                <div key={c} className="flex items-start gap-2 text-xs sm:text-sm text-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </div>
              ))
            )}
          </div>

          {evaluation.missedConcepts.length > 0 && (
            <div className="space-y-2">
              <span className="font-mono text-xs text-error font-semibold uppercase block">
                Concepts to Strengthen ({evaluation.missedConcepts.length})
              </span>
              {evaluation.missedConcepts.map((m) => (
                <div key={m} className="flex items-start gap-2 text-xs sm:text-sm text-on-surface-variant">
                  <span className="font-mono text-error font-bold">!</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 5. Timed 15-Minute Mock Session Modal */
export function MockSessionModal({
  open,
  roleId,
  onSubmitEvaluation,
  onClose,
}: {
  open: boolean;
  roleId: RoleId;
  onSubmitEvaluation: (ev: EvaluatedPractice) => void;
  onClose: () => void;
}) {
  const role = getRoleById(roleId);
  const sessionPrompts = role.prompts.slice(0, 3);
  const [stepIdx, setStepIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!open) return;
    setStepIdx(0);
    setSecondsLeft(15 * 60);
    setAnswers({});
    setFinished(false);
  }, [open, roleId]);

  useEffect(() => {
    if (!open || finished) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [open, finished]);

  if (!open) return null;

  const currentPrompt = sessionPrompts[stepIdx];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleFinishSession = () => {
    sessionPrompts.forEach((p) => {
      const txt = (answers[p.id] ?? '').trim();
      if (txt.length > 10) {
        const res = evaluateInterviewAnswer(p, txt);
        onSubmitEvaluation({
          id: `mock-${p.id}-${Date.now()}`,
          roleId,
          promptId: p.id,
          promptNumber: p.numberLabel,
          question: p.question,
          answerText: txt,
          score: res.score,
          coveredConcepts: res.coveredConcepts,
          missedConcepts: res.missedConcepts,
          feedbackSummary: res.feedbackSummary,
          evaluatedAt: 'Mock Session',
        });
      }
    });
    setFinished(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-modal-title"
    >
      <div className="w-full max-w-xl rounded-2xl border border-outline bg-surface-container shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-primary font-semibold uppercase">
              {role.shortLabel} Rapid Assessment
            </span>
            <h2 id="mock-modal-title" className="font-display font-bold text-lg text-on-surface">
              15-Minute Mock Session
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-primary tabular-nums">
              <Clock className="w-4 h-4" />
              <span>
                {mins}:{secs}
              </span>
            </span>
            <button
              type="button"
              aria-label="Exit mock session"
              onClick={onClose}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-high cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {finished ? (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-on-surface">
                Mock Session Evaluated
              </h3>
              <p className="text-sm text-on-surface-variant">
                Your submitted responses have been scored against the {role.name} local rubric and
                added to Recent Practice &amp; Rubrics.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-lg bg-[#F5A623] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
              >
                Return to Interview Studio
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant">
                <span>
                  Question {stepIdx + 1} of {sessionPrompts.length}
                </span>
                <span>{currentPrompt.category}</span>
              </div>

              <p className="font-display font-semibold text-base sm:text-lg text-on-surface">
                {currentPrompt.question}
              </p>

              <textarea
                rows={6}
                value={answers[currentPrompt.id] ?? ''}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [currentPrompt.id]: e.target.value }))
                }
                placeholder="Write a concise, structured technical response..."
                className="w-full rounded-xl bg-surface-low border border-outline p-3.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
              />

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-lg bg-surface-high text-sm font-medium text-on-surface disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>

                {stepIdx < sessionPrompts.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => i + 1)}
                    className="px-5 py-2 rounded-lg bg-[#F5A623] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
                  >
                    Next Prompt
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishSession}
                    className="px-5 py-2 rounded-lg bg-[#F5A623] text-[#1a1200] font-display font-bold text-sm cursor-pointer"
                  >
                    Score &amp; Finish
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
