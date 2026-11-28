import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  AppRoute,
  AppState,
  EvaluatedPractice,
  RoadmapDeliverable,
  RoleId,
  UserProfile,
} from './types/skillora';
import { getRoleById, INITIAL_APP_STATE } from './data/rolesData';
import { calibrateCompetenciesFromText } from './utils/analyzer';
import { LandingView } from './components/LandingView';
import { WorkspaceShell } from './components/WorkspaceShell';
import { DiscoverView } from './components/DiscoverView';
import { AuditView } from './components/AuditView';
import { RoadmapView } from './components/RoadmapView';
import { InterviewView } from './components/InterviewView';
import {
  BreakdownModal,
  CalibrationModal,
  DeliverableModal,
  MockSessionModal,
  ProfileModal,
} from './components/Modals';

const STORAGE_KEY = 'skillora_state_v1';
const THEME_KEY = 'skillora_theme';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      profile: { ...INITIAL_APP_STATE.profile, ...(parsed.profile ?? {}) },
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('landing');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  // Modal states
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [calibrationTab, setCalibrationTab] = useState<'resume' | 'jd' | null>(null);
  const [activeDeliverable, setActiveDeliverable] = useState<RoadmapDeliverable | null>(null);
  const [activeBreakdown, setActiveBreakdown] = useState<EvaluatedPractice | null>(null);
  const [mockSessionOpen, setMockSessionOpen] = useState(false);

  // Toast feedback state
  const [toast, setToast] = useState<{ title: string; desc: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const showToast = useCallback((title: string, desc: string) => {
    setToast({ title, desc });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectRole = (roleId: RoleId) => {
    setState((prev) => ({ ...prev, activeRoleId: roleId }));
  };

  const handleNavigateWorkspace = (
    nextRoute: Exclude<AppRoute, 'landing'>,
    roleId?: RoleId
  ) => {
    if (roleId) {
      setState((prev) => ({ ...prev, activeRoleId: roleId }));
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (profile: UserProfile, roleId: RoleId) => {
    setState((prev) => ({
      ...prev,
      activeRoleId: roleId,
      profile,
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Profile Updated',
          detail: `${profile.fullName} · ${getRoleById(roleId).name}`,
          timestamp: 'Just now',
          read: false,
        },
        ...prev.notifications.slice(0, 5),
      ],
    }));
    showToast('Profile Saved', `Active track calibrated for ${getRoleById(roleId).name}.`);
  };

  const handleResetDemo = () => {
    setState(INITIAL_APP_STATE);
    setProfileModalOpen(false);
    showToast('Demo Workspace Reset', 'Restored initial Skillora benchmark state.');
  };

  const handleApplyCalibration = (resumeText: string, fileName: string, jdText: string) => {
    const role = getRoleById(state.activeRoleId);
    const calibrated = calibrateCompetenciesFromText(
      role,
      resumeText,
      jdText,
      state.profile.customSkills
    );

    setState((prev) => ({
      ...prev,
      resumeTextByRole: { ...prev.resumeTextByRole, [role.id]: resumeText },
      resumeFileNameByRole: { ...prev.resumeFileNameByRole, [role.id]: fileName },
      jdTextByRole: { ...prev.jdTextByRole, [role.id]: jdText },
      competencyOverrides: { ...prev.competencyOverrides, [role.id]: calibrated },
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Gap Audit Recalibrated',
          detail: `Parsed ${fileName} against ${role.name} benchmark.`,
          timestamp: 'Just now',
          read: false,
        },
        ...prev.notifications.slice(0, 5),
      ],
    }));

    showToast('Audit Recalibrated', `Updated ${role.competencies.length} competency scores.`);
  };

  const handleAdjustCompetencyScore = (competencyId: string, score: number) => {
    setState((prev) => {
      const existing = prev.competencyOverrides[prev.activeRoleId] ?? {};
      return {
        ...prev,
        competencyOverrides: {
          ...prev.competencyOverrides,
          [prev.activeRoleId]: {
            ...existing,
            [competencyId]: score,
          },
        },
      };
    });
  };

  const handleToggleDeliverable = (deliverableId: string, xp: number, title: string) => {
    setState((prev) => {
      const nextDone = !prev.completedDeliverables[deliverableId];
      if (nextDone) {
        showToast('Milestone Advanced', `+${xp} XP added for "${title}".`);
      }
      return {
        ...prev,
        completedDeliverables: {
          ...prev.completedDeliverables,
          [deliverableId]: nextDone,
        },
      };
    });
  };

  const handleSaveDraft = (promptId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      interviewDrafts: {
        ...prev.interviewDrafts,
        [promptId]: text,
      },
    }));
  };

  const handleToggleSavePrompt = (promptId: string) => {
    setState((prev) => ({
      ...prev,
      savedPromptIds: {
        ...prev.savedPromptIds,
        [promptId]: !prev.savedPromptIds[promptId],
      },
    }));
  };

  const handleSubmitEvaluation = (evaluation: EvaluatedPractice) => {
    setState((prev) => ({
      ...prev,
      evaluations: [evaluation, ...prev.evaluations],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `Rubric Scored: ${evaluation.score}%`,
          detail: `${evaluation.promptNumber} evaluated for ${getRoleById(evaluation.roleId).shortLabel}.`,
          timestamp: 'Just now',
          read: false,
        },
        ...prev.notifications.slice(0, 5),
      ],
    }));
  };

  const handleMarkNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  return (
    <>
      {route === 'landing' ? (
        <LandingView
          state={state}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSelectRole={handleSelectRole}
          onNavigateWorkspace={handleNavigateWorkspace}
          onOpenProfileModal={() => setProfileModalOpen(true)}
        />
      ) : (
        <WorkspaceShell
          activeRoute={route}
          profile={state.profile}
          notifications={state.notifications}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={(next) => {
            setRoute(next);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenProfileModal={() => setProfileModalOpen(true)}
          onMarkNotificationsRead={handleMarkNotificationsRead}
        >
          {route === 'discover' && (
            <DiscoverView
              state={state}
              onSelectRole={handleSelectRole}
              onNavigate={(r) => handleNavigateWorkspace(r)}
              onOpenProfileModal={() => setProfileModalOpen(true)}
            />
          )}

          {route === 'audit' && (
            <AuditView
              state={state}
              onNavigate={(r) => handleNavigateWorkspace(r)}
              onOpenCalibrationModal={(tab) => setCalibrationTab(tab)}
              onAdjustCompetencyScore={handleAdjustCompetencyScore}
            />
          )}

          {route === 'roadmap' && (
            <RoadmapView
              state={state}
              onToggleDeliverable={handleToggleDeliverable}
              onOpenDeliverableModal={(deliv) => setActiveDeliverable(deliv)}
              onShowToast={showToast}
            />
          )}

          {route === 'interview' && (
            <InterviewView
              state={state}
              onSaveDraft={handleSaveDraft}
              onToggleSavePrompt={handleToggleSavePrompt}
              onSubmitEvaluation={handleSubmitEvaluation}
              onOpenBreakdownModal={(ev) => setActiveBreakdown(ev)}
              onOpenMockSessionModal={() => setMockSessionOpen(true)}
              onShowToast={showToast}
            />
          )}
        </WorkspaceShell>
      )}

      {/* Modals */}
      <ProfileModal
        open={profileModalOpen}
        profile={state.profile}
        activeRoleId={state.activeRoleId}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSaveProfile={handleSaveProfile}
        onResetDemo={handleResetDemo}
        onClose={() => setProfileModalOpen(false)}
      />

      <CalibrationModal
        open={calibrationTab !== null}
        initialTab={calibrationTab ?? 'resume'}
        state={state}
        onApplyCalibration={handleApplyCalibration}
        onClose={() => setCalibrationTab(null)}
      />

      <DeliverableModal
        deliverable={activeDeliverable}
        completed={
          activeDeliverable ? Boolean(state.completedDeliverables[activeDeliverable.id]) : false
        }
        onToggleComplete={() => {
          if (activeDeliverable) {
            handleToggleDeliverable(
              activeDeliverable.id,
              activeDeliverable.xp,
              activeDeliverable.title
            );
          }
        }}
        onClose={() => setActiveDeliverable(null)}
      />

      <BreakdownModal evaluation={activeBreakdown} onClose={() => setActiveBreakdown(null)} />

      <MockSessionModal
        open={mockSessionOpen}
        roleId={state.activeRoleId}
        onSubmitEvaluation={handleSubmitEvaluation}
        onClose={() => setMockSessionOpen(false)}
      />

      {/* Delight Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-50 p-3.5 rounded-xl border border-[#F5A623]/40 bg-surface-container shadow-2xl flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-[#F5A623]/20 text-primary flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display font-bold text-xs sm:text-sm text-on-surface truncate">
              {toast.title}
            </p>
            <p className="text-xs text-on-surface-variant truncate">{toast.desc}</p>
          </div>
        </div>
      )}
    </>
  );
}
