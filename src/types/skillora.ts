export type RoleId =
  | 'frontend-developer'
  | 'backend-developer'
  | 'full-stack-developer'
  | 'software-engineer'
  | 'ui-ux-designer'
  | 'data-analyst'
  | 'data-scientist'
  | 'product-designer';

export type AppRoute = 'landing' | 'discover' | 'audit' | 'roadmap' | 'interview';

export type CompetencyStatus = 'matched' | 'partial' | 'missing';

export interface Competency {
  id: string;
  name: string;
  category: string;
  currentScore: number;
  targetScore: number;
  summary: string;
  keywords: string[];
}

export interface RoadmapDeliverable {
  id: string;
  level: 1 | 2 | 3;
  title: string;
  description: string;
  estimateLabel: string;
  xp: number;
  prLabel?: string;
  checklist: string[];
  deliverableSummary: string;
}

export interface InterviewPrompt {
  id: string;
  numberLabel: string;
  frequencyLabel: string;
  category: string;
  question: string;
  expectedConcepts: string[];
  conceptKeywords: string[][];
  sampleStructure: string;
}

export interface RoleTrack {
  id: RoleId;
  name: string;
  shortLabel: string;
  benchmarkSummary: string;
  jobCountLabel: string;
  weeklyInsight: string;
  competencies: Competency[];
  deliverables: RoadmapDeliverable[];
  prompts: InterviewPrompt[];
  sampleResumeText: string;
  sampleJobDescription: string;
}

export interface EvaluatedPractice {
  id: string;
  roleId: RoleId;
  promptId: string;
  promptNumber: string;
  question: string;
  answerText: string;
  score: number;
  coveredConcepts: string[];
  missedConcepts: string[];
  feedbackSummary: string;
  evaluatedAt: string;
}

export interface UserProfile {
  fullName: string;
  degree: string;
  graduationYear: string;
  experienceLevel: 'Student / Intern' | 'Junior (0-2 yrs)' | 'Mid-Level (2-5 yrs)';
  customSkills: string[];
  signedIn: boolean;
}

export interface ActivityNotification {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  read: boolean;
}

export interface AppState {
  activeRoleId: RoleId;
  profile: UserProfile;
  resumeTextByRole: Partial<Record<RoleId, string>>;
  resumeFileNameByRole: Partial<Record<RoleId, string>>;
  jdTextByRole: Partial<Record<RoleId, string>>;
  competencyOverrides: Partial<Record<RoleId, Record<string, number>>>;
  completedDeliverables: Record<string, boolean>;
  interviewDrafts: Record<string, string>;
  savedPromptIds: Record<string, boolean>;
  evaluations: EvaluatedPractice[];
  notifications: ActivityNotification[];
}
