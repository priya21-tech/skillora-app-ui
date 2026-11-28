import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';

void main() {
  runApp(const SkilloraApp());
}

/* -------------------------------------------------------------------------- */
/*                                 DATA MODELS                                */
/* -------------------------------------------------------------------------- */

enum RoleId {
  frontendDeveloper,
  backendDeveloper,
  fullStackDeveloper,
  softwareEngineer,
  uiUxDesigner,
  dataAnalyst,
  dataScientist,
  productDesigner,
}

enum CompetencyStatus { matched, partial, missing }

class Competency {
  final String id;
  final String name;
  final String category;
  final int currentScore;
  final int targetScore;
  final String summary;
  final List<String> keywords;

  const Competency({
    required this.id,
    required this.name,
    required this.category,
    required this.currentScore,
    required this.targetScore,
    required this.summary,
    required this.keywords,
  });

  CompetencyStatus get status => getCompetencyStatus(currentScore, targetScore);

  Competency copyWith({int? currentScore}) {
    return Competency(
      id: id,
      name: name,
      category: category,
      currentScore: currentScore ?? this.currentScore,
      targetScore: targetScore,
      summary: summary,
      keywords: keywords,
    );
  }
}

CompetencyStatus getCompetencyStatus(int current, int target) {
  if (current >= target - 7) return CompetencyStatus.matched;
  if (current >= target - 25) return CompetencyStatus.partial;
  return CompetencyStatus.missing;
}

class RoadmapDeliverable {
  final String id;
  final int level;
  final String title;
  final String description;
  final String estimateLabel;
  final int xp;
  final String? prLabel;
  final String deliverableSummary;
  final List<String> checklist;

  const RoadmapDeliverable({
    required this.id,
    required this.level,
    required this.title,
    required this.description,
    required this.estimateLabel,
    required this.xp,
    this.prLabel,
    required this.deliverableSummary,
    required this.checklist,
  });
}

class InterviewPrompt {
  final String id;
  final String numberLabel;
  final String frequencyLabel;
  final String category;
  final String question;
  final List<String> expectedConcepts;
  final List<List<String>> conceptKeywords;
  final String sampleStructure;

  const InterviewPrompt({
    required this.id,
    required this.numberLabel,
    required this.frequencyLabel,
    required this.category,
    required this.question,
    required this.expectedConcepts,
    required this.conceptKeywords,
    required this.sampleStructure,
  });
}

class RoleTrack {
  final RoleId id;
  final String name;
  final String shortLabel;
  final String benchmarkSummary;
  final String jobCountLabel;
  final String weeklyInsight;
  final List<Competency> competencies;
  final List<RoadmapDeliverable> deliverables;
  final List<InterviewPrompt> prompts;
  final String sampleResumeText;
  final String sampleJobDescription;

  const RoleTrack({
    required this.id,
    required this.name,
    required this.shortLabel,
    required this.benchmarkSummary,
    required this.jobCountLabel,
    required this.weeklyInsight,
    required this.competencies,
    required this.deliverables,
    required this.prompts,
    required this.sampleResumeText,
    required this.sampleJobDescription,
  });
}

class EvaluatedPractice {
  final String id;
  final RoleId roleId;
  final String promptId;
  final String promptNumber;
  final String question;
  final String answerText;
  final int score;
  final List<String> coveredConcepts;
  final List<String> missedConcepts;
  final String feedbackSummary;
  final String evaluatedAt;

  const EvaluatedPractice({
    required this.id,
    required this.roleId,
    required this.promptId,
    required this.promptNumber,
    required this.question,
    required this.answerText,
    required this.score,
    required this.coveredConcepts,
    required this.missedConcepts,
    required this.feedbackSummary,
    required this.evaluatedAt,
  });
}

class UserProfile {
  final String fullName;
  final String degree;
  final String graduationYear;
  final String experienceLevel;
  final List<String> customSkills;
  final bool signedIn;

  const UserProfile({
    required this.fullName,
    required this.degree,
    required this.graduationYear,
    required this.experienceLevel,
    required this.customSkills,
    required this.signedIn,
  });

  UserProfile copyWith({
    String? fullName,
    String? degree,
    String? graduationYear,
    String? experienceLevel,
    List<String>? customSkills,
    bool? signedIn,
  }) {
    return UserProfile(
      fullName: fullName ?? this.fullName,
      degree: degree ?? this.degree,
      graduationYear: graduationYear ?? this.graduationYear,
      experienceLevel: experienceLevel ?? this.experienceLevel,
      customSkills: customSkills ?? this.customSkills,
      signedIn: signedIn ?? this.signedIn,
    );
  }
}

class ActivityNotification {
  final String id;
  final String title;
  final String detail;
  final String timestamp;
  final bool read;

  const ActivityNotification({
    required this.id,
    required this.title,
    required this.detail,
    required this.timestamp,
    this.read = false,
  });

  ActivityNotification copyWith({bool? read}) {
    return ActivityNotification(
      id: id,
      title: title,
      detail: detail,
      timestamp: timestamp,
      read: read ?? this.read,
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                ROLE CATALOG                                */
/* -------------------------------------------------------------------------- */

const List<RoleTrack> kRoleTracks = [
  RoleTrack(
    id: RoleId.frontendDeveloper,
    name: 'Frontend Developer',
    shortLabel: 'Frontend',
    benchmarkSummary:
        'Frontend engineering roles prioritize semantic HTML/CSS, modern TypeScript + React architecture, state management, automated testing, and Core Web Vitals optimization.',
    jobCountLabel: 'Calibrated against 142 tech unicorn job requirements.',
    weeklyInsight:
        'Frontend candidates with TypeScript generics proficiency pass round-two screens 42% faster.',
    competencies: [
      Competency(
        id: 'fe-js',
        name: 'JavaScript',
        category: 'Languages & Core Runtime',
        currentScore: 92,
        targetScore: 90,
        summary: 'ES6+, Async, V8 event loop',
        keywords: ['javascript', 'es6', 'async', 'await', 'promises', 'closures', 'dom'],
      ),
      Competency(
        id: 'fe-react',
        name: 'React',
        category: 'Core Frameworks & Hooks',
        currentScore: 78,
        targetScore: 85,
        summary: 'Component lifecycle, custom hooks',
        keywords: ['react', 'hooks', 'useeffect', 'usememo', 'jsx', 'components', 'context'],
      ),
      Competency(
        id: 'fe-css',
        name: 'CSS & Responsive Layout',
        category: 'UI Engineering',
        currentScore: 82,
        targetScore: 85,
        summary: 'Flexbox, CSS Grid, Tailwind',
        keywords: ['css', 'tailwind', 'flexbox', 'grid', 'responsive', 'scss', 'layout'],
      ),
      Competency(
        id: 'fe-ts',
        name: 'TypeScript',
        category: 'Languages & Typing Systems',
        currentScore: 70,
        targetScore: 85,
        summary: 'Generics, utility types',
        keywords: ['typescript', 'generics', 'types', 'interfaces', 'strict', 'zod'],
      ),
      Competency(
        id: 'fe-state',
        name: 'State Management',
        category: 'Redux Toolkit / Zustand',
        currentScore: 60,
        targetScore: 80,
        summary: 'Store architecture, async thunks',
        keywords: ['redux', 'zustand', 'state', 'tanstack', 'query', 'store', 'cache'],
      ),
      Competency(
        id: 'fe-perf',
        name: 'Web Vitals & Perf',
        category: 'LCP, INP, CLS & Bundling',
        currentScore: 55,
        targetScore: 80,
        summary: 'Lazy loading, chunk splitting',
        keywords: ['performance', 'web vitals', 'lcp', 'cls', 'inp', 'lighthouse', 'lazy'],
      ),
      Competency(
        id: 'fe-a11y',
        name: 'Web Accessibility (WCAG)',
        category: 'UI Engineering & a11y',
        currentScore: 45,
        targetScore: 75,
        summary: 'ARIA roles & keyboard navigation',
        keywords: ['accessibility', 'wcag', 'a11y', 'aria', 'keyboard', 'screen reader', 'focus'],
      ),
      Competency(
        id: 'fe-test',
        name: 'Automated Testing',
        category: 'Jest, RTL, Playwright',
        currentScore: 40,
        targetScore: 75,
        summary: 'Integration & unit coverage',
        keywords: ['jest', 'vitest', 'testing library', 'playwright', 'cypress', 'unit test'],
      ),
      Competency(
        id: 'fe-ci',
        name: 'Build Tools & CI',
        category: 'Vite, Webpack, GitHub Actions',
        currentScore: 80,
        targetScore: 75,
        summary: 'Bundling optimizations',
        keywords: ['vite', 'webpack', 'github actions', 'ci/cd', 'eslint', 'docker'],
      ),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'fe-d1',
        level: 1,
        title: 'Semantic HTML5 & Tokenized Design Layout',
        description:
            'Build a responsive landmark-driven layout using CSS Grid, custom properties, and zero layout shift.',
        estimateLabel: 'Completed',
        xp: 100,
        prLabel: 'PR #11 Demo',
        deliverableSummary:
            'Responsive 3-breakpoint shell scoring 100 on Lighthouse SEO and Best Practices.',
        checklist: [
          'Use semantic landmarks (<header>, <nav>, <main>, <footer>)',
          'Enforce fluid typography with clamp() and logical spacing tokens',
          'Verify 0px horizontal overflow from 360px to 1440px',
        ],
      ),
      RoadmapDeliverable(
        id: 'fe-d2',
        level: 1,
        title: 'Async Data Hook with AbortController & Retry',
        description:
            'Author a reusable typed fetch hook handling race conditions, caching, and cancellation.',
        estimateLabel: 'Completed',
        xp: 120,
        prLabel: 'PR #15 Demo',
        deliverableSummary:
            'Zero-dependency typed hook preventing stale request overwrite on rapid filter switches.',
        checklist: [
          'Attach AbortController cleanup inside useEffect',
          'Expose typed loading, error, and stale-while-revalidate states',
          'Handle exponential backoff retry on transient 5xx responses',
        ],
      ),
      RoadmapDeliverable(
        id: 'fe-d4',
        level: 2,
        title: 'Implement Accessible Design System Components',
        description: 'Compliant with WCAG 2.1 AA keyboard focus rings, ARIA roles & tokens.',
        estimateLabel: 'Due in 3 days',
        xp: 150,
        deliverableSummary:
            'Accessible modal, combobox, and tabs primitive tested with keyboard-only navigation.',
        checklist: [
          'Implement focus trap and Shift+Tab reverse cycling inside dialogs',
          'Restore focus to the triggering element on Escape or backdrop close',
          'Add aria-live="polite" announcements for dynamic status updates',
        ],
      ),
      RoadmapDeliverable(
        id: 'fe-d5',
        level: 2,
        title: 'Migrate State Logic to Zustand Store',
        description:
            'Engineered with persistent localStorage middleware and optimistic rollback handlers.',
        estimateLabel: 'Verified by Unit Runner',
        xp: 150,
        prLabel: 'PR #24 Demo',
        deliverableSummary:
            'Decoupled client store with selector memoization and deterministic optimistic rollbacks.',
        checklist: [
          'Split state slices and avoid broad store subscriptions',
          'Configure versioned localStorage persistence middleware',
          'Write rollback handler when optimistic mutation rejects',
        ],
      ),
      RoadmapDeliverable(
        id: 'fe-d6',
        level: 2,
        title: 'Setup Vitest & React Testing Library Suite',
        description:
            'Author end-to-end user journeys hitting minimum 85% branch coverage on interactive modals.',
        estimateLabel: 'Estimated ~4.5 hrs',
        xp: 180,
        deliverableSummary:
            'Automated CI test suite covering user-centric queries, keyboard interactions, and error states.',
        checklist: [
          'Query elements by accessible role and label rather than test IDs',
          'Test keyboard Escape, Enter, and Tab navigation flows',
          'Add Playwright smoke test for critical multi-step form flow',
        ],
      ),
      RoadmapDeliverable(
        id: 'fe-d7',
        level: 3,
        title: 'Core Web Vitals Budget & Route Code Splitting',
        description:
            'Optimize LCP below 1.8s and INP below 100ms via route-level lazy chunks and bundle analysis.',
        estimateLabel: 'Estimated ~5 hrs',
        xp: 220,
        deliverableSummary:
            'Bundle budget report reducing initial JS payload by >35% with zero CLS regressions.',
        checklist: [
          'Profile long tasks in Chrome DevTools Performance panel',
          'Split heavy chart/editor modules with React.lazy + Suspense',
          'Preload hero media and reserve explicit aspect-ratio containers',
        ],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'fe-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Web Vitals',
        question:
            'How do you diagnose and fix a high Interaction to Next Paint (INP) score on a data-heavy React dashboard?',
        expectedConcepts: [
          'Identify long main-thread tasks using Chrome DevTools Performance & web-vitals attribution',
          'Defer non-urgent state updates with useTransition or virtualize large lists',
          'Avoid layout thrashing by batching DOM reads/writes and memoizing expensive derived selectors',
        ],
        conceptKeywords: [
          ['long task', 'devtools', 'profiler', 'main thread', 'inp'],
          ['usetransition', 'deferred', 'virtual', 'windowing', 'debounce'],
          ['memo', 'usememo', 'selector', 'rerender', 'layout', 'reflow'],
        ],
        sampleStructure:
            '1. Measure INP breakdown with web-vitals.\n2. Break up long tasks (>50ms) and wrap filter updates in startTransition.\n3. Virtualize large lists and memoize derived selectors.',
      ),
      InterviewPrompt(
        id: 'fe-p2',
        numberLabel: 'Prompt #02',
        frequencyLabel: 'High Frequency',
        category: 'React & State',
        question:
            'Explain Virtual DOM reconciliation and why stable keys matter during list updates.',
        expectedConcepts: [
          'Fiber tree diffing compares element types and keys level-by-level in O(n) heuristic',
          'Array index keys cause state mismatch and DOM node reuse bugs when items reorder or insert',
          'Stable unique IDs preserve component state and minimize unnecessary DOM mutations',
        ],
        conceptKeywords: [
          ['fiber', 'reconciliation', 'diff', 'tree', 'heuristic', 'virtual dom'],
          ['index', 'reorder', 'insert', 'delete', 'stale', 'mismatch'],
          ['unique', 'stable', 'id', 'preserve', 'state', 'mutation'],
        ],
        sampleStructure:
            '1. Explain Fiber tree diffing by type and key.\n2. Contrast stable IDs vs array index keys.\n3. Give a controlled-input bug example.',
      ),
      InterviewPrompt(
        id: 'fe-p4',
        numberLabel: 'Prompt #04',
        frequencyLabel: 'High Frequency',
        category: 'Accessibility',
        question: 'Implement a WCAG-compliant modal keyboard trap and explain focus restoration.',
        expectedConcepts: [
          'Query focusable elements inside dialog and wrap Tab / Shift+Tab at boundaries',
          'Close on Escape key with proper aria-modal="true" and role="dialog" semantics',
          'Capture document.activeElement before open and restore focus to trigger element on unmount',
        ],
        conceptKeywords: [
          ['tab', 'shift+tab', 'focusable', 'wrap', 'trap'],
          ['escape', 'aria-modal', 'role="dialog"', 'dialog'],
          ['activeelement', 'restore', 'trigger', 'unmount', 'dismiss'],
        ],
        sampleStructure:
            '1. Add role="dialog" and aria-modal="true".\n2. Wrap Tab and Shift+Tab between first and last focusable nodes.\n3. Restore focus to trigger on close.',
      ),
      InterviewPrompt(
        id: 'fe-p5',
        numberLabel: 'Prompt #05',
        frequencyLabel: 'High Frequency',
        category: 'Accessibility',
        question:
            'How would you structure a multi-step form in React with client-side validation, accessibility focus management, and persistent draft storage?',
        expectedConcepts: [
          'Aria-live announcements & focus management across route steps',
          'Decoupled schema validation (Zod/Yup) per sub-step state',
          'Form state isolation with persistent local storage recovery',
        ],
        conceptKeywords: [
          ['aria-live', 'focus', 'heading', 'step', 'accessibility'],
          ['zod', 'yup', 'schema', 'validation', 'sub-step', 'error'],
          ['localstorage', 'persist', 'draft', 'recovery', 'debounce', 'state'],
        ],
        sampleStructure:
            '1. Model step transitions with per-step Zod validation.\n2. Move focus to step heading and announce errors via aria-live.\n3. Persist drafts to localStorage with debounced serialization.',
      ),
    ],
    sampleResumeText:
        'Jordan Lee — Frontend Developer. Skills: JavaScript (ES6+), React, TypeScript, Tailwind CSS, Vite, GitHub Actions, Zustand.',
    sampleJobDescription:
        'Frontend Developer requiring React, TypeScript generics, Zustand/Redux, WCAG 2.1 AA accessibility, Vitest/Playwright testing, and Core Web Vitals optimization.',
  },
  RoleTrack(
    id: RoleId.backendDeveloper,
    name: 'Backend Developer',
    shortLabel: 'Backend',
    benchmarkSummary:
        'Backend engineering benchmarks evaluate API design, relational data modeling, concurrency, distributed caching, observability, and security.',
    jobCountLabel: 'Calibrated against 118 backend platform engineering specs.',
    weeklyInsight:
        'Backend candidates who explain idempotency keys and database indexing trade-offs score 38% higher in system rounds.',
    competencies: [
      Competency(id: 'be-node', name: 'Node.js / Go / Python', category: 'Core Runtime', currentScore: 84, targetScore: 85, summary: 'Concurrency, streams, event loop', keywords: ['node', 'typescript', 'go', 'python', 'express', 'async']),
      Competency(id: 'be-sql', name: 'PostgreSQL & Indexing', category: 'Data Persistence', currentScore: 76, targetScore: 85, summary: 'B-Tree indexes, query plans, ACID', keywords: ['postgres', 'postgresql', 'sql', 'index', 'transactions', 'acid']),
      Competency(id: 'be-api', name: 'REST & API Contracts', category: 'API Design', currentScore: 88, targetScore: 85, summary: 'Pagination, idempotency, OpenAPI', keywords: ['rest', 'api', 'openapi', 'idempotency', 'pagination']),
      Competency(id: 'be-cache', name: 'Redis & Caching', category: 'Performance', currentScore: 58, targetScore: 80, summary: 'TTL eviction, cache-aside patterns', keywords: ['redis', 'cache', 'ttl', 'invalidation']),
      Competency(id: 'be-queue', name: 'Queues & Async Jobs', category: 'Distributed Systems', currentScore: 48, targetScore: 75, summary: 'BullMQ, Kafka, dead-letter queues', keywords: ['kafka', 'rabbitmq', 'queue', 'worker', 'dlq']),
      Competency(id: 'be-docker', name: 'Docker & CI/CD', category: 'Infrastructure', currentScore: 79, targetScore: 75, summary: 'Multi-stage builds, health checks', keywords: ['docker', 'kubernetes', 'ci/cd', 'github actions']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'be-d1',
        level: 1,
        title: 'Normalized Schema & Migration Pipeline',
        description: 'Design Postgres tables with foreign keys, composite indexes, and rollback migrations.',
        estimateLabel: 'Completed',
        xp: 100,
        prLabel: 'PR #09 Demo',
        deliverableSummary: 'Zero-downtime migration suite with EXPLAIN ANALYZE verification.',
        checklist: ['Add composite index on filter columns', 'Enforce foreign-key constraints', 'Verify query plans under 100k rows'],
      ),
      RoadmapDeliverable(
        id: 'be-d3',
        level: 2,
        title: 'Sliding-Window Rate Limiter in Redis',
        description: 'Protect public endpoints with atomic Lua scripts and standard Retry-After headers.',
        estimateLabel: 'Due in 4 days',
        xp: 160,
        deliverableSummary: 'Sub-2ms distributed rate limiter with graceful fallback.',
        checklist: ['Use atomic Redis ZSET window', 'Emit X-RateLimit-Remaining headers', 'Verify 429 burst behavior'],
      ),
      RoadmapDeliverable(
        id: 'be-d5',
        level: 3,
        title: 'OpenTelemetry Tracing Across API + DB',
        description: 'Instrument request spans from HTTP ingress through SQL queries.',
        estimateLabel: 'Estimated ~5 hrs',
        xp: 220,
        deliverableSummary: 'End-to-end trace correlation IDs in structured JSON logs.',
        checklist: ['Propagate traceparent header', 'Redact PII from log payloads', 'Alert on p95 latency regression'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'be-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Databases',
        question: 'How do you diagnose and fix an N+1 query bottleneck in a relational API endpoint?',
        expectedConcepts: [
          'Detect repeated queries via query logs or OpenTelemetry spans',
          'Replace per-row queries with JOINs, WHERE IN batching, or DataLoader',
          'Verify reduced query count and latency with EXPLAIN ANALYZE',
        ],
        conceptKeywords: [
          ['n+1', 'log', 'span', 'trace'],
          ['join', 'batch', 'dataloader', 'where in'],
          ['explain', 'latency', 'index'],
        ],
        sampleStructure: '1. Confirm N+1 via SQL logging.\n2. Batch child lookups with WHERE IN or JOIN.\n3. Validate with EXPLAIN ANALYZE.',
      ),
      InterviewPrompt(
        id: 'be-p2',
        numberLabel: 'Prompt #02',
        frequencyLabel: 'High Frequency',
        category: 'Distributed Systems',
        question: 'Explain how you design an idempotent POST endpoint for financial or order mutations.',
        expectedConcepts: [
          'Require client-generated Idempotency-Key header stored with request hash',
          'Execute mutation inside atomic DB transaction with unique key constraint',
          'Replay stored response on duplicate key and reject mismatched payloads',
        ],
        conceptKeywords: [
          ['idempotency', 'header', 'uuid'],
          ['transaction', 'atomic', 'unique'],
          ['replay', 'duplicate', 'mismatch'],
        ],
        sampleStructure: '1. Require Idempotency-Key header.\n2. Guard inside DB transaction.\n3. Replay stored response safely.',
      ),
    ],
    sampleResumeText: 'Alex Rivera — Backend Developer. Skills: Node.js, TypeScript, Express, PostgreSQL, Docker, REST APIs.',
    sampleJobDescription: 'Backend Engineer requiring Node.js/Go, PostgreSQL indexing, Redis caching, queues, and OpenTelemetry.',
  },
  RoleTrack(
    id: RoleId.fullStackDeveloper,
    name: 'Full Stack Developer',
    shortLabel: 'Full Stack',
    benchmarkSummary:
        'Full stack roles demand end-to-end ownership across React/TypeScript UI, typed backend APIs, database schemas, authentication, and deployment.',
    jobCountLabel: 'Calibrated against 134 product-engineering job specs.',
    weeklyInsight:
        'Full stack portfolios with shared end-to-end TypeScript validation (client to DB) get 2.1x more technical callbacks.',
    competencies: [
      Competency(id: 'fs-react', name: 'React & Next.js / Vite', category: 'Frontend Architecture', currentScore: 80, targetScore: 85, summary: 'SSR/SPA routing, form UX', keywords: ['react', 'next', 'vite', 'frontend']),
      Competency(id: 'fs-ts', name: 'End-to-End TypeScript', category: 'Type Safety', currentScore: 76, targetScore: 85, summary: 'Shared DTOs & Zod schemas', keywords: ['typescript', 'zod', 'types', 'schema']),
      Competency(id: 'fs-db', name: 'SQL & ORM Modeling', category: 'Databases', currentScore: 68, targetScore: 80, summary: 'Postgres, Drizzle/Prisma', keywords: ['postgres', 'sql', 'prisma', 'drizzle']),
      Competency(id: 'fs-auth', name: 'Auth & Session Flows', category: 'Security', currentScore: 62, targetScore: 80, summary: 'OAuth2, RBAC, secure cookies', keywords: ['auth', 'oauth', 'session', 'rbac', 'jwt']),
      Competency(id: 'fs-test', name: 'E2E & API Testing', category: 'Quality', currentScore: 46, targetScore: 75, summary: 'Playwright & Supertest', keywords: ['playwright', 'vitest', 'jest', 'testing']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'fs-d1',
        level: 1,
        title: 'Shared Zod Contract Across Client & Server',
        description: 'Validate form input on client and reuse exact schema in Express middleware.',
        estimateLabel: 'Completed',
        xp: 110,
        prLabel: 'PR #08 Demo',
        deliverableSummary: 'Single source of truth eliminating client/API payload drift.',
        checklist: ['Export shared schema', 'Return 400 field errors', 'Render accessible form errors'],
      ),
      RoadmapDeliverable(
        id: 'fs-d2',
        level: 2,
        title: 'Role-Based Auth & Protected API Middleware',
        description: 'Implement session cookies, RBAC route guards, and server-side ownership checks.',
        estimateLabel: 'Due in 2 days',
        xp: 160,
        deliverableSummary: 'Zero trust backend enforcing ownership on every mutation.',
        checklist: ['Verify token server-side', 'Prevent IDOR in WHERE clauses', 'Test 401/403 paths'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'fs-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Architecture',
        question: 'Walk through how you prevent Insecure Direct Object Reference (IDOR) vulnerabilities in a full-stack app.',
        expectedConcepts: [
          'Derive actor identity strictly from verified server session, never client body',
          'Scope database WHERE clauses with both resource ID and owner/tenant ID',
          'Add automated negative tests asserting 403/404 for cross-user access',
        ],
        conceptKeywords: [
          ['session', 'token', 'server'],
          ['where', 'owner', 'tenant', 'scope'],
          ['403', '404', 'test', 'unauthorized'],
        ],
        sampleStructure: '1. Extract actor from verified session.\n2. Scope SQL WHERE by ownerId.\n3. Add negative 403/404 tests.',
      ),
    ],
    sampleResumeText: 'Samira Patel — Full Stack Developer. Skills: React, TypeScript, Node.js, PostgreSQL, Prisma, Docker.',
    sampleJobDescription: 'Full Stack Engineer requiring React, TypeScript, Node/Express, Postgres, RBAC auth, and Playwright.',
  },
  RoleTrack(
    id: RoleId.softwareEngineer,
    name: 'Software Engineer',
    shortLabel: 'SWE',
    benchmarkSummary:
        'Generalist Software Engineer tracks emphasize data structures & algorithms, clean modular design, concurrency, testing rigor, and system scalability.',
    jobCountLabel: 'Calibrated against 165 Tier-1 SWE new-grad & mid-level rubrics.',
    weeklyInsight:
        'Candidates who state time/space complexity before coding pass algorithmic screens 35% more consistently.',
    competencies: [
      Competency(id: 'swe-dsa', name: 'Data Structures & Algos', category: 'Problem Solving', currentScore: 76, targetScore: 85, summary: 'Graphs, DP, complexity analysis', keywords: ['algorithms', 'data structures', 'graphs', 'complexity']),
      Competency(id: 'swe-sys', name: 'System Design', category: 'Architecture', currentScore: 62, targetScore: 80, summary: 'Load balancing, sharding, CAP', keywords: ['system design', 'sharding', 'scalability', 'caching']),
      Competency(id: 'swe-oop', name: 'Clean Code & Design', category: 'Engineering Craft', currentScore: 84, targetScore: 85, summary: 'Modularity, SOLID, refactoring', keywords: ['oop', 'solid', 'refactoring', 'python', 'java']),
      Competency(id: 'swe-conc', name: 'Concurrency & Threads', category: 'Systems', currentScore: 54, targetScore: 75, summary: 'Locks, deadlocks, async pools', keywords: ['concurrency', 'mutex', 'async', 'deadlock']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'swe-d1',
        level: 1,
        title: 'LRU Cache & Rate Limiter Library',
        description: 'Implement O(1) LRU cache with doubly-linked list + hash map and thread-safe tests.',
        estimateLabel: 'Completed',
        xp: 110,
        prLabel: 'PR #06 Demo',
        deliverableSummary: 'Benchmarked O(1) get/put operations with 100% edge-case coverage.',
        checklist: ['Handle capacity 0 & updates', 'Test deterministic TTL eviction', 'Benchmark 100k ops'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'swe-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Algorithms',
        question: 'How do you design an LRU Cache supporting O(1) get and put operations?',
        expectedConcepts: [
          'Combine HashMap for O(1) lookup with Doubly Linked List for O(1) eviction order',
          'Move accessed nodes to head and evict tail on capacity overflow',
          'Handle edge cases: existing key update, capacity=1, and thread safety',
        ],
        conceptKeywords: [
          ['hashmap', 'map', 'doubly linked list', 'o(1)'],
          ['head', 'tail', 'evict', 'capacity'],
          ['edge case', 'update', 'lock'],
        ],
        sampleStructure: '1. HashMap + Doubly Linked List.\n2. Promote accessed node to head.\n3. Evict tail at capacity.',
      ),
    ],
    sampleResumeText: 'Taylor Chen — Software Engineer. Skills: Python, Java, TypeScript, Algorithms, SQL, Docker.',
    sampleJobDescription: 'Software Engineer requiring Algorithms, System Design, Concurrency, and automated testing.',
  },
  RoleTrack(
    id: RoleId.uiUxDesigner,
    name: 'UI/UX Designer',
    shortLabel: 'UI/UX',
    benchmarkSummary:
        'UI/UX benchmarks measure user research synthesis, interaction flows, Figma component systems, accessibility contrast, and usability testing.',
    jobCountLabel: 'Calibrated against 96 product design & UX team rubrics.',
    weeklyInsight:
        'Designers presenting measurable usability test findings (task completion & error drop) advance 2.4x faster.',
    competencies: [
      Competency(id: 'ux-sys', name: 'Figma Design Systems', category: 'Visual Systems', currentScore: 86, targetScore: 85, summary: 'Variables, variants, auto-layout', keywords: ['figma', 'design system', 'tokens', 'variables']),
      Competency(id: 'ux-ia', name: 'User Flows & IA', category: 'Interaction Design', currentScore: 80, targetScore: 85, summary: 'Edge cases, empty/error states', keywords: ['user flow', 'wireframe', 'prototype']),
      Competency(id: 'ux-test', name: 'Usability Testing', category: 'Validation', currentScore: 56, targetScore: 80, summary: 'Moderated tasks, SUS, heuristic audit', keywords: ['usability testing', 'heuristic', 'moderation']),
      Competency(id: 'ux-a11y', name: 'Accessibility & Contrast', category: 'Inclusive Design', currentScore: 52, targetScore: 80, summary: 'WCAG AA contrast, focus order', keywords: ['accessibility', 'wcag', 'contrast', 'focus']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'ux-d1',
        level: 1,
        title: 'Tokenized Multi-Theme Figma Component Library',
        description: 'Build semantic light/dark color variables, spacing scale, and interactive button states.',
        estimateLabel: 'Completed',
        xp: 110,
        prLabel: 'Figma Kit v2',
        deliverableSummary: 'Accessible token kit passing WCAG AA contrast across both themes.',
        checklist: ['Bind semantic surface variables', 'Include interactive focus states', 'Verify 4.5:1 contrast'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'ux-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Design Systems',
        question: 'How do you structure semantic design tokens to support both light and dark modes without contrast bugs?',
        expectedConcepts: [
          'Separate primitive palette tokens from semantic role tokens',
          'Test WCAG AA contrast ratios (4.5:1 body, 3:1 UI) in both modes',
          'Document token naming conventions for Figma Variables and CSS alignment',
        ],
        conceptKeywords: [
          ['primitive', 'semantic', 'token', 'variable'],
          ['contrast', 'wcag', '4.5', 'dark mode'],
          ['naming', 'css', 'handoff'],
        ],
        sampleStructure: '1. Primitive vs semantic tokens.\n2. Audit contrast pairs per theme.\n3. Align naming with engineering.',
      ),
    ],
    sampleResumeText: 'Maya Lin — UI/UX Designer. Skills: Figma, Design Systems, Variables, Prototyping, User Flows, WCAG.',
    sampleJobDescription: 'UI/UX Designer requiring Figma systems, moderated usability testing, and WCAG AA accessibility.',
  },
  RoleTrack(
    id: RoleId.dataAnalyst,
    name: 'Data Analyst',
    shortLabel: 'Data Analyst',
    benchmarkSummary:
        'Data Analyst tracks assess SQL fluency, metric definition, BI storytelling, Python/spreadsheet modeling, experiment sanity checks, and stakeholder clarity.',
    jobCountLabel: 'Calibrated against 108 analytics & BI role scorecards.',
    weeklyInsight:
        'Analysts who frame KPI drops using cohort segmentation and funnel conversion pass case studies 44% more often.',
    competencies: [
      Competency(id: 'da-sql', name: 'Advanced SQL', category: 'Querying', currentScore: 85, targetScore: 90, summary: 'CTEs, window functions, cohorts', keywords: ['sql', 'cte', 'window function', 'bigquery']),
      Competency(id: 'da-bi', name: 'BI Dashboards (Tableau/Looker)', category: 'Visualization', currentScore: 78, targetScore: 85, summary: 'Executive KPIs, drill-downs', keywords: ['tableau', 'looker', 'dashboard', 'visualization']),
      Competency(id: 'da-stat', name: 'Hypothesis & A/B Analysis', category: 'Statistics', currentScore: 54, targetScore: 80, summary: 'p-value, confidence intervals, SRM', keywords: ['a/b test', 'statistics', 'hypothesis', 'p-value']),
      Competency(id: 'da-etl', name: 'dbt & Data Modeling', category: 'Analytics Eng', currentScore: 44, targetScore: 70, summary: 'Fact/dim tables, schema tests', keywords: ['dbt', 'warehouse', 'star schema']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'da-d1',
        level: 1,
        title: 'SQL Retention Cohort & Funnel Query Pack',
        description: 'Author clean CTE + window function queries computing Day-1/7/30 retention.',
        estimateLabel: 'Completed',
        xp: 110,
        prLabel: 'SQL Pack v1',
        deliverableSummary: 'Readable, documented SQL views verified against edge-case nulls.',
        checklist: ['Use DENSE_RANK and LAG cleanly', 'Normalize UTC timestamps', 'Exclude internal test accounts'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'da-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'SQL',
        question: 'Explain the difference between ROW_NUMBER(), RANK(), and DENSE_RANK() with a practical business example.',
        expectedConcepts: [
          'ROW_NUMBER assigns unique sequential IDs; RANK leaves gaps on ties; DENSE_RANK leaves no gaps',
          'Practical use case: deduplicating latest user event vs top-N salary/revenue tiers',
          'Pair with PARTITION BY and deterministic ORDER BY tie-breakers',
        ],
        conceptKeywords: [
          ['row_number', 'rank', 'dense_rank', 'tie'],
          ['dedup', 'latest', 'top', 'example'],
          ['partition by', 'order by', 'tie-breaker'],
        ],
        sampleStructure: '1. Contrast tie behavior.\n2. Show latest-event deduplication example.\n3. Mention deterministic ORDER BY.',
      ),
    ],
    sampleResumeText: 'Devon Brooks — Data Analyst. Skills: SQL, Tableau, Excel, Python, Pandas, Cohort Analysis.',
    sampleJobDescription: 'Data Analyst requiring Advanced SQL, Tableau/Looker, A/B testing, and dbt modeling.',
  },
  RoleTrack(
    id: RoleId.dataScientist,
    name: 'Data Scientist',
    shortLabel: 'Data Scientist',
    benchmarkSummary:
        'Data Science roles test statistical inference, feature engineering, ML model selection, offline/online evaluation, and production deployment.',
    jobCountLabel: 'Calibrated against 92 ML & applied data science rubrics.',
    weeklyInsight:
        'Candidates who link model metrics (PR-AUC, calibration) directly to business cost trade-offs stand out immediately.',
    competencies: [
      Competency(id: 'ds-ml', name: 'Supervised ML & Ensembles', category: 'Modeling', currentScore: 82, targetScore: 85, summary: 'XGBoost, regularization, bias-variance', keywords: ['machine learning', 'xgboost', 'scikit-learn', 'classification']),
      Competency(id: 'ds-feat', name: 'Feature Engineering & Leakage', category: 'Data Prep', currentScore: 64, targetScore: 85, summary: 'Time-split CV, target encoding', keywords: ['feature engineering', 'leakage', 'cross-validation']),
      Competency(id: 'ds-eval', name: 'Model Evaluation & Calibration', category: 'Validation', currentScore: 60, targetScore: 80, summary: 'PR-AUC, log loss, threshold tuning', keywords: ['precision', 'recall', 'pr-auc', 'calibration']),
      Competency(id: 'ds-mlops', name: 'MLOps & Drift Monitoring', category: 'Production', currentScore: 44, targetScore: 75, summary: 'Feature stores, data drift', keywords: ['mlops', 'drift', 'mlflow', 'monitoring']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'ds-d1',
        level: 1,
        title: 'Leakage-Free Churn Pipeline with Baseline Heuristic',
        description: 'Compare rule baseline vs regularized logistic regression and XGBoost on time-split CV.',
        estimateLabel: 'Completed',
        xp: 120,
        prLabel: 'Notebook + Src',
        deliverableSummary: 'Reproducible scikit-learn pipeline with zero future-target leakage.',
        checklist: ['Split train/val chronologically', 'Fit encoders inside CV folds', 'Report PR-AUC'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'ds-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Validation',
        question: 'You are classifying fraud (0.5% positive rate). Why is Accuracy misleading and what metrics do you use?',
        expectedConcepts: [
          'A trivial all-negative model gets 99.5% accuracy while catching zero fraud',
          'Use Precision-Recall AUC (PR-AUC), F1/F-beta, and precision at review capacity',
          'Tune decision threshold using asymmetric cost matrix',
        ],
        conceptKeywords: [
          ['imbalance', 'trivial', '99.5', 'majority'],
          ['pr-auc', 'precision', 'recall', 'f1'],
          ['threshold', 'cost', 'false negative'],
        ],
        sampleStructure: '1. Show majority-class accuracy trap.\n2. Recommend PR-AUC & Precision@K.\n3. Tie threshold to fraud cost.',
      ),
    ],
    sampleResumeText: 'Priya Nair — Data Scientist. Skills: Python, Pandas, scikit-learn, XGBoost, PyTorch, SQL.',
    sampleJobDescription: 'Data Scientist requiring Python, XGBoost, leakage-free validation, PR-AUC, and MLOps.',
  },
  RoleTrack(
    id: RoleId.productDesigner,
    name: 'Product Designer',
    shortLabel: 'Product Design',
    benchmarkSummary:
        'Product Designer benchmarks balance product strategy, problem framing, end-to-end UX execution, metrics literacy, and cross-functional leadership.',
    jobCountLabel: 'Calibrated against 88 senior product design role scorecards.',
    weeklyInsight:
        'Product designers who tie design decisions to activation or retention hypotheses pass portfolio reviews 2x faster.',
    competencies: [
      Competency(id: 'pd-strat', name: 'Product Strategy & Framing', category: 'Product Sense', currentScore: 80, targetScore: 85, summary: 'Problem scoping, tradeoffs', keywords: ['product strategy', 'problem framing', 'trade-off']),
      Competency(id: 'pd-ux', name: 'End-to-End Interaction UX', category: 'Craft', currentScore: 84, targetScore: 85, summary: 'Core loops, edge states', keywords: ['interaction', 'ux', 'flows', 'onboarding']),
      Competency(id: 'pd-met', name: 'Metrics & Experimentation', category: 'Analytical Rigor', currentScore: 56, targetScore: 80, summary: 'Funnel hypotheses, A/B impact', keywords: ['metrics', 'kpi', 'conversion', 'retention', 'a/b test']),
      Competency(id: 'pd-a11y', name: 'Inclusive & Accessible UX', category: 'Standards', currentScore: 50, targetScore: 75, summary: 'WCAG AA, keyboard & touch', keywords: ['accessibility', 'wcag', 'inclusive', 'touch target']),
    ],
    deliverables: [
      RoadmapDeliverable(
        id: 'pd-d1',
        level: 1,
        title: 'Problem Statement & Hypothesis One-Pager',
        description: 'Frame user pain, business objective, non-goals, and measurable success criteria.',
        estimateLabel: 'Completed',
        xp: 110,
        prLabel: 'Brief v1',
        deliverableSummary: 'Aligned PM + Design brief cutting scope thrash before wireframing.',
        checklist: ['Define user JTBD', 'Pair target KPI with guardrail', 'List explicit V1 non-goals'],
      ),
    ],
    prompts: [
      InterviewPrompt(
        id: 'pd-p1',
        numberLabel: 'Prompt #01',
        frequencyLabel: 'High Frequency',
        category: 'Product Sense',
        question: 'How do you decide what to cut when engineering tells you your ideal design takes 6 weeks instead of 2?',
        expectedConcepts: [
          'Protect the core user value and critical usability path over secondary polish',
          'Slice scope into V1 validation release + V2 enhancements',
          'Use existing system components instead of custom one-off widgets',
        ],
        conceptKeywords: [
          ['core', 'value', 'critical', 'usability'],
          ['v1', 'phased', 'slice', 'ship'],
          ['design system', 'existing', 'reuse'],
        ],
        sampleStructure: '1. Protect core user outcome.\n2. Reuse existing system patterns.\n3. Sequence polish into V2.',
      ),
    ],
    sampleResumeText: 'Elena Vance — Product Designer. Skills: Product Strategy, End-to-End UX, Figma, Prototyping.',
    sampleJobDescription: 'Product Designer requiring problem framing, Figma systems, metrics literacy, and WCAG AA UX.',
  },
];

/* -------------------------------------------------------------------------- */
/*                            ANALYZERS & RUBRICS                             */
/* -------------------------------------------------------------------------- */

Map<String, int> calibrateCompetenciesFromText({
  required RoleTrack role,
  required String resumeText,
  required String jdText,
  required List<String> customSkills,
}) {
  final normalizedResume = '$resumeText ${customSkills.join(' ')}'.toLowerCase();
  final normalizedJd = jdText.toLowerCase();
  final Map<String, int> result = {};

  for (final comp in role.competencies) {
    final matched = comp.keywords
        .where((kw) => normalizedResume.contains(kw.toLowerCase()))
        .length;
    final jdMatches = comp.keywords
        .where((kw) => normalizedJd.contains(kw.toLowerCase()))
        .length;

    final denominator = math.max(1, math.min(4, comp.keywords.length));
    int calibrated = (35 + (matched / denominator) * 58).round();

    if (jdMatches > 0 && matched == 0) {
      calibrated = math.min(calibrated, 42);
    } else if (jdMatches > 0 && matched >= 2) {
      calibrated = math.min(96, calibrated + 6);
    }

    result[comp.id] = calibrated.clamp(25, 97);
  }
  return result;
}

EvaluatedPractice evaluateInterviewAnswer({
  required RoleId roleId,
  required InterviewPrompt prompt,
  required String rawAnswer,
  String evaluatedAt = 'Just now',
}) {
  final answer = rawAnswer.trim();
  final lower = answer.toLowerCase();
  final words = answer.split(RegExp(r'\s+')).where((w) => w.isNotEmpty).toList();
  final wordCount = words.length;

  final List<String> covered = [];
  final List<String> missed = [];

  for (int i = 0; i < prompt.expectedConcepts.length; i++) {
    final concept = prompt.expectedConcepts[i];
    final kwGroup = i < prompt.conceptKeywords.length ? prompt.conceptKeywords[i] : <String>[];
    final hasHit = kwGroup.any((kw) => lower.contains(kw.toLowerCase()));
    if (hasHit) {
      covered.add(concept);
    } else {
      missed.add(concept);
    }
  }

  final conceptScore =
      (covered.length / math.max(1, prompt.expectedConcepts.length)) * 70.0;
  final depthScore = math.min(20.0, (wordCount / 120.0) * 20.0);
  final hasStructure =
      RegExp(r'\d\.|first|second|finally|trade-?off|for example', caseSensitive: false)
          .hasMatch(answer);
  final structureBonus = hasStructure ? 10.0 : 4.0;
  final score = (conceptScore + depthScore + structureBonus).round().clamp(18, 98);

  String summary;
  if (covered.length == prompt.expectedConcepts.length && wordCount >= 80) {
    summary = 'Strong structured coverage across all core rubric expectations.';
  } else if (covered.isNotEmpty) {
    final firstMissed = missed.isNotEmpty ? ' Missed: ${missed.first}.' : '';
    summary =
        'Addressed ${covered.length} of ${prompt.expectedConcepts.length} core concepts.$firstMissed';
  } else {
    summary =
        'Response is brief or misses expected technical mechanisms. Expand with concrete steps.';
  }

  return EvaluatedPractice(
    id: 'eval-${DateTime.now().microsecondsSinceEpoch}',
    roleId: roleId,
    promptId: prompt.id,
    promptNumber: prompt.numberLabel,
    question: prompt.question,
    answerText: answer,
    score: score,
    coveredConcepts: covered,
    missedConcepts: missed,
    feedbackSummary: summary,
    evaluatedAt: evaluatedAt,
  );
}

/* -------------------------------------------------------------------------- */
/*                               THEME & COLORS                               */
/* -------------------------------------------------------------------------- */

class SkilloraColors {
  static const amberPrimary = Color(0xFFF5A623);
  static const amberSoft = Color(0xFFFFC880);
  static const onAmber = Color(0xFF1A1200);
  static const skyTertiary = Color(0xFF7CD0FF);
  static const emeraldGood = Color(0xFF34D399);
  static const coralError = Color(0xFFFFB4AB);

  // Dark Palette
  static const darkSurface = Color(0xFF0E0E0F);
  static const darkLow = Color(0xFF171617);
  static const darkCard = Color(0xFF1C1B1D);
  static const darkHigh = Color(0xFF262527);
  static const darkText = Color(0xFFECE9E6);
  static const darkMuted = Color(0xFFB8AD9F);

  // Light Palette
  static const lightSurface = Color(0xFFF7F6F2);
  static const lightCard = Color(0xFFFFFFFF);
  static const lightHigh = Color(0xFFEFEDE7);
  static const lightText = Color(0xFF141416);
  static const lightMuted = Color(0xFF5B5954);
}

/* -------------------------------------------------------------------------- */
/*                               MAIN APP STATE                               */
/* -------------------------------------------------------------------------- */

class SkilloraApp extends StatefulWidget {
  const SkilloraApp({super.key});

  @override
  State<SkilloraApp> createState() => _SkilloraAppState();
}

class _SkilloraAppState extends State<SkilloraApp> {
  bool _isDark = true;
  bool _showLanding = false;
  int _tabIndex = 0; // 0: Discover, 1: Audit, 2: Roadmap, 3: Interview
  RoleId _activeRoleId = RoleId.frontendDeveloper;

  UserProfile _profile = const UserProfile(
    fullName: 'Jordan Lee',
    degree: 'B.S. Computer Science',
    graduationYear: '2026',
    experienceLevel: 'Student / Intern',
    customSkills: ['JavaScript', 'React', 'CSS', 'TypeScript', 'Vite'],
    signedIn: false,
  );

  final Map<RoleId, Map<String, int>> _competencyOverrides = {};
  final Map<RoleId, String> _resumeNames = {};
  final Map<String, bool> _completedDeliverables = {
    'fe-d1': true,
    'fe-d2': true,
    'fe-d5': true,
    'be-d1': true,
    'fs-d1': true,
    'swe-d1': true,
    'ux-d1': true,
    'da-d1': true,
    'ds-d1': true,
    'pd-d1': true,
  };
  final Map<String, String> _interviewDrafts = {};
  final Map<String, bool> _savedPrompts = {'fe-p5': true};

  late List<EvaluatedPractice> _evaluations = [
    const EvaluatedPractice(
      id: 'eval-init-1',
      roleId: RoleId.frontendDeveloper,
      promptId: 'fe-p2',
      promptNumber: 'Prompt #02',
      question: 'Explain Virtual DOM reconciliation and keys',
      answerText:
          'React builds a virtual fiber tree and reconciles differences by comparing element types and keys.',
      score: 88,
      coveredConcepts: [
        'Fiber tree diffing compares element types and keys level-by-level in O(n) heuristic',
        'Stable unique IDs preserve component state and minimize unnecessary DOM mutations',
      ],
      missedConcepts: [
        'Array index keys cause state mismatch and DOM node reuse bugs when items reorder or insert',
      ],
      feedbackSummary:
          'Covered fiber tree traversal and heuristic assumptions. Missed: key re-order index mutation edge cases.',
      evaluatedAt: '2 hours ago',
    ),
    const EvaluatedPractice(
      id: 'eval-init-2',
      roleId: RoleId.frontendDeveloper,
      promptId: 'fe-p4',
      promptNumber: 'Prompt #04',
      question: 'Implement WCAG compliant modal keyboard trap',
      answerText: 'Listen for Escape key and apply role="dialog" with aria-modal="true".',
      score: 65,
      coveredConcepts: [
        'Close on Escape key with proper aria-modal="true" and role="dialog" semantics',
      ],
      missedConcepts: [
        'Query focusable elements inside dialog and wrap Tab / Shift+Tab at boundaries',
        'Capture document.activeElement before open and restore focus to trigger element on unmount',
      ],
      feedbackSummary:
          'Handled Escape key listener properly. Missed: shift+tab reverse loop wrapping and focus restoration.',
      evaluatedAt: 'Yesterday',
    ),
  ];

  List<ActivityNotification> _notifications = [
    const ActivityNotification(
      id: 'n1',
      title: 'Industry Benchmark Synced',
      detail: 'Frontend Developer scorecard calibrated against 142 live role specs.',
      timestamp: 'Today',
    ),
    const ActivityNotification(
      id: 'n2',
      title: 'PR #24 Deliverable Verified',
      detail: 'Zustand store migration marked complete (+150 Readiness XP).',
      timestamp: 'Yesterday',
    ),
  ];

  final GlobalKey<ScaffoldMessengerState> _messengerKey = GlobalKey<ScaffoldMessengerState>();

  RoleTrack get _activeRole => kRoleTracks.firstWhere((r) => r.id == _activeRoleId);

  List<Competency> get _activeCompetencies {
    final overrides = _competencyOverrides[_activeRoleId] ?? {};
    return _activeRole.competencies
        .map((c) => c.copyWith(currentScore: overrides[c.id] ?? c.currentScore))
        .toList();
  }

  int get _readinessScore {
    final comps = _activeCompetencies;
    if (comps.isEmpty) return 0;
    final sum = comps.fold<int>(0, (acc, c) => acc + c.currentScore);
    return (sum / comps.length).round();
  }

  void _showToast(String title, String message) {
    _messengerKey.currentState?.hideCurrentSnackBar();
    _messengerKey.currentState?.showSnackBar(
      SnackBar(
        behavior: SnackBarBehavior.floating,
        backgroundColor: _isDark ? SkilloraColors.darkHigh : SkilloraColors.lightCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: SkilloraColors.amberPrimary, width: 0.8),
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              title,
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: _isDark ? SkilloraColors.darkText : SkilloraColors.lightText,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              message,
              style: TextStyle(
                fontSize: 12,
                color: _isDark ? SkilloraColors.darkMuted : SkilloraColors.lightMuted,
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _selectRole(RoleId id) {
    setState(() => _activeRoleId = id);
  }

  void _toggleDeliverable(RoadmapDeliverable deliv) {
    final current = _completedDeliverables[deliv.id] ?? false;
    setState(() {
      _completedDeliverables[deliv.id] = !current;
    });
    if (!current) {
      _showToast('Milestone Advanced', '+${deliv.xp} XP added for "${deliv.title}".');
    }
  }

  void _applyCalibration(String resumeText, String fileName, String jdText) {
    final updated = calibrateCompetenciesFromText(
      role: _activeRole,
      resumeText: resumeText,
      jdText: jdText,
      customSkills: _profile.customSkills,
    );
    setState(() {
      _competencyOverrides[_activeRoleId] = updated;
      _resumeNames[_activeRoleId] = fileName;
      _notifications = [
        ActivityNotification(
          id: 'n-${DateTime.now().millisecondsSinceEpoch}',
          title: 'Gap Audit Recalibrated',
          detail: 'Parsed $fileName against ${_activeRole.name} benchmark.',
          timestamp: 'Just now',
        ),
        ..._notifications.take(4),
      ];
    });
    _showToast(
      'Audit Recalibrated',
      'Updated ${_activeRole.competencies.length} competency scores.',
    );
  }

  void _openProfileSheet(BuildContext context) {
    final nameCtrl = TextEditingController(text: _profile.fullName);
    final degreeCtrl = TextEditingController(text: _profile.degree);
    final yearCtrl = TextEditingController(text: _profile.graduationYear);
    final skillsCtrl = TextEditingController(text: _profile.customSkills.join(', '));
    RoleId tempRole = _activeRoleId;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: _isDark ? SkilloraColors.darkCard : SkilloraColors.lightCard,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (ctx, setSheetState) {
            return Padding(
              padding: EdgeInsets.fromLTRB(
                20,
                16,
                20,
                MediaQuery.of(ctx).viewInsets.bottom + 24,
              ),
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Center(
                      child: Container(
                        width: 40,
                        height: 4,
                        decoration: BoxDecoration(
                          color: Colors.grey.withValues(alpha: 0.4),
                          borderRadius: BorderRadius.circular(2),
                        ),
                      ),
                    ),
                    const SizedBox(height: 16),
                    const Text(
                      'Demo Profile & Preferences',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(height: 16),
                    TextField(
                      controller: nameCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Full Name',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 12),
                    DropdownButtonFormField<RoleId>(
                      value: tempRole,
                      decoration: const InputDecoration(
                        labelText: 'Target Role',
                        border: OutlineInputBorder(),
                      ),
                      items: kRoleTracks
                          .map((r) => DropdownMenuItem(value: r.id, child: Text(r.name)))
                          .toList(),
                      onChanged: (val) {
                        if (val != null) setSheetState(() => tempRole = val);
                      },
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          flex: 2,
                          child: TextField(
                            controller: degreeCtrl,
                            decoration: const InputDecoration(
                              labelText: 'Degree / Major',
                              border: OutlineInputBorder(),
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: TextField(
                            controller: yearCtrl,
                            decoration: const InputDecoration(
                              labelText: 'Grad Year',
                              border: OutlineInputBorder(),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: skillsCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Skills (comma-separated)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 12),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      title: const Text('Dark Mode'),
                      value: _isDark,
                      activeColor: SkilloraColors.amberPrimary,
                      onChanged: (val) {
                        setState(() => _isDark = val);
                        setSheetState(() {});
                      },
                    ),
                    const SizedBox(height: 12),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton(
                        style: FilledButton.styleFrom(
                          backgroundColor: SkilloraColors.amberPrimary,
                          foregroundColor: SkilloraColors.onAmber,
                          padding: const EdgeInsets.symmetric(vertical: 14),
                        ),
                        onPressed: () {
                          final parsedSkills = skillsCtrl.text
                              .split(',')
                              .map((s) => s.trim())
                              .where((s) => s.isNotEmpty)
                              .toList();
                          setState(() {
                            _activeRoleId = tempRole;
                            _profile = _profile.copyWith(
                              fullName: nameCtrl.text.trim().isEmpty
                                  ? 'Jordan Lee'
                                  : nameCtrl.text.trim(),
                              degree: degreeCtrl.text.trim(),
                              graduationYear: yearCtrl.text.trim(),
                              customSkills: parsedSkills,
                              signedIn: true,
                            );
                          });
                          Navigator.pop(ctx);
                          _showToast('Profile Saved', 'Calibrated for ${_activeRole.name}.');
                        },
                        child: const Text(
                          'Save Profile',
                          style: TextStyle(fontWeight: FontWeight.w700),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final themeData = ThemeData(
      useMaterial3: true,
      brightness: _isDark ? Brightness.dark : Brightness.light,
      scaffoldBackgroundColor:
          _isDark ? SkilloraColors.darkSurface : SkilloraColors.lightSurface,
      colorScheme: ColorScheme(
        brightness: _isDark ? Brightness.dark : Brightness.light,
        primary: SkilloraColors.amberPrimary,
        onPrimary: SkilloraColors.onAmber,
        secondary: SkilloraColors.amberSoft,
        onSecondary: SkilloraColors.onAmber,
        tertiary: SkilloraColors.skyTertiary,
        error: SkilloraColors.coralError,
        onError: const Color(0xFF690005),
        surface: _isDark ? SkilloraColors.darkCard : SkilloraColors.lightCard,
        onSurface: _isDark ? SkilloraColors.darkText : SkilloraColors.lightText,
      ),
      cardTheme: CardThemeData(
        color: _isDark ? SkilloraColors.darkCard : SkilloraColors.lightCard,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: BorderSide(
            color: _isDark
                ? Colors.white.withValues(alpha: 0.08)
                : Colors.black.withValues(alpha: 0.08),
          ),
        ),
      ),
    );

    return MaterialApp(
      title: 'Skillora',
      debugShowCheckedModeBanner: false,
      scaffoldMessengerKey: _messengerKey,
      theme: themeData,
      home: Builder(
        builder: (innerContext) {
          if (_showLanding) {
            return LandingOverviewScreen(
              activeRole: _activeRole,
              readinessScore: _readinessScore,
              isDark: _isDark,
              onToggleTheme: () => setState(() => _isDark = !_isDark),
              onSelectRole: _selectRole,
              onEnterWorkspace: (tab) => setState(() {
                _tabIndex = tab;
                _showLanding = false;
              }),
              onOpenProfile: () => _openProfileSheet(innerContext),
            );
          }

          const routeTitles = [
            'HOME DISCOVER',
            'GAP AUDIT',
            'CAREER ROADMAP',
            'INTERVIEW PRACTICE',
          ];

          return Scaffold(
            appBar: AppBar(
              backgroundColor:
                  (_isDark ? SkilloraColors.darkSurface : SkilloraColors.lightSurface)
                      .withValues(alpha: 0.92),
              elevation: 0,
              titleSpacing: 16,
              title: InkWell(
                onTap: () => setState(() => _showLanding = true),
                borderRadius: BorderRadius.circular(8),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const _BrandLogoBox(size: 32),
                    const SizedBox(width: 10),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'Skillora',
                          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                        ),
                        Text(
                          routeTitles[_tabIndex],
                          style: TextStyle(
                            fontSize: 10,
                            letterSpacing: 1.0,
                            fontWeight: FontWeight.w700,
                            color: _isDark
                                ? SkilloraColors.darkMuted
                                : SkilloraColors.lightMuted,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              actions: [
                IconButton(
                  tooltip: _isDark ? 'Light mode' : 'Dark mode',
                  icon: Icon(_isDark ? Icons.light_mode_outlined : Icons.dark_mode_outlined),
                  onPressed: () => setState(() => _isDark = !_isDark),
                ),
                IconButton(
                  tooltip: 'Notifications',
                  icon: Badge(
                    isLabelVisible: _notifications.any((n) => !n.read),
                    backgroundColor: SkilloraColors.amberPrimary,
                    child: const Icon(Icons.notifications_outlined),
                  ),
                  onPressed: () {
                    setState(() {
                      _notifications =
                          _notifications.map((n) => n.copyWith(read: true)).toList();
                    });
                    showDialog(
                      context: innerContext,
                      builder: (dCtx) => AlertDialog(
                        title: const Text('Recent Activity'),
                        content: SizedBox(
                          width: 340,
                          child: ListView.separated(
                            shrinkWrap: true,
                            itemCount: _notifications.length,
                            separatorBuilder: (_, __) => const Divider(),
                            itemBuilder: (_, i) {
                              final n = _notifications[i];
                              return ListTile(
                                dense: true,
                                contentPadding: EdgeInsets.zero,
                                title: Text(n.title,
                                    style: const TextStyle(fontWeight: FontWeight.w600)),
                                subtitle: Text(n.detail),
                                trailing: Text(n.timestamp,
                                    style: const TextStyle(fontSize: 11)),
                              );
                            },
                          ),
                        ),
                        actions: [
                          TextButton(
                            onPressed: () => Navigator.pop(dCtx),
                            child: const Text('Close'),
                          ),
                        ],
                      ),
                    );
                  },
                ),
                Padding(
                  padding: const EdgeInsets.only(right: 12),
                  child: GestureDetector(
                    onTap: () => _openProfileSheet(innerContext),
                    child: CircleAvatar(
                      radius: 16,
                      backgroundColor: SkilloraColors.amberPrimary,
                      child: Text(
                        _profile.fullName.isNotEmpty ? _profile.fullName[0].toUpperCase() : 'J',
                        style: const TextStyle(
                          color: SkilloraColors.onAmber,
                          fontWeight: FontWeight.w800,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
            body: IndexedStack(
              index: _tabIndex,
              children: [
                DiscoverScreen(
                  activeRole: _activeRole,
                  readinessScore: _readinessScore,
                  completedDeliverables: _completedDeliverables,
                  profileSignedIn: _profile.signedIn,
                  hasEvaluations: _evaluations.any((e) => e.roleId == _activeRoleId),
                  onSelectRole: _selectRole,
                  onNavigateTab: (idx) => setState(() => _tabIndex = idx),
                  onOpenProfile: () => _openProfileSheet(innerContext),
                ),
                AuditScreen(
                  activeRole: _activeRole,
                  competencies: _activeCompetencies,
                  readinessScore: _readinessScore,
                  loadedFileName: _resumeNames[_activeRoleId],
                  onApplyCalibration: _applyCalibration,
                  onAdjustScore: (compId, newVal) {
                    setState(() {
                      _competencyOverrides.putIfAbsent(_activeRoleId, () => {})[compId] = newVal;
                    });
                  },
                  onPrepareRoadmap: () => setState(() => _tabIndex = 2),
                ),
                RoadmapScreen(
                  activeRole: _activeRole,
                  completedDeliverables: _completedDeliverables,
                  onToggleDeliverable: _toggleDeliverable,
                  onShowToast: _showToast,
                ),
                InterviewScreen(
                  activeRole: _activeRole,
                  drafts: _interviewDrafts,
                  savedPromptIds: _savedPrompts,
                  evaluations:
                      _evaluations.where((e) => e.roleId == _activeRoleId).toList(),
                  onDraftChanged: (promptId, val) {
                    setState(() => _interviewDrafts[promptId] = val);
                  },
                  onToggleSaved: (promptId) {
                    setState(() {
                      _savedPrompts[promptId] = !(_savedPrompts[promptId] ?? false);
                    });
                  },
                  onAddEvaluation: (ev) {
                    setState(() => _evaluations = [ev, ..._evaluations]);
                    _showToast(
                      'Rubric Scored: ${ev.score}%',
                      'Covered ${ev.coveredConcepts.length} expected concepts.',
                    );
                  },
                  onShowToast: _showToast,
                ),
              ],
            ),
            bottomNavigationBar: NavigationBar(
              selectedIndex: _tabIndex,
              backgroundColor:
                  _isDark ? const Color(0xFF09090A) : SkilloraColors.lightCard,
              indicatorColor: SkilloraColors.amberPrimary.withValues(alpha: 0.2),
              onDestinationSelected: (idx) => setState(() => _tabIndex = idx),
              destinations: const [
                NavigationDestination(
                  icon: Icon(Icons.home_outlined),
                  selectedIcon: Icon(Icons.home, color: SkilloraColors.amberPrimary),
                  label: 'Discover',
                ),
                NavigationDestination(
                  icon: Icon(Icons.analytics_outlined),
                  selectedIcon: Icon(Icons.analytics, color: SkilloraColors.amberPrimary),
                  label: 'Audit',
                ),
                NavigationDestination(
                  icon: Icon(Icons.explore_outlined),
                  selectedIcon: Icon(Icons.explore, color: SkilloraColors.amberPrimary),
                  label: 'Roadmap',
                ),
                NavigationDestination(
                  icon: Icon(Icons.record_voice_over_outlined),
                  selectedIcon:
                      Icon(Icons.record_voice_over, color: SkilloraColors.amberPrimary),
                  label: 'Interview',
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                              SHARED UI WIDGETS                             */
/* -------------------------------------------------------------------------- */

class _BrandLogoBox extends StatelessWidget {
  final double size;
  const _BrandLogoBox({this.size = 30});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: SkilloraColors.amberPrimary,
        borderRadius: BorderRadius.circular(8),
      ),
      child: const Icon(
        Icons.hexagon_outlined,
        color: SkilloraColors.onAmber,
        size: 18,
      ),
    );
  }
}

class _ReadinessRing extends StatelessWidget {
  final int percent;
  final double size;
  final double strokeWidth;
  final Color textColor;

  const _ReadinessRing({
    required this.percent,
    this.size = 64,
    this.strokeWidth = 5,
    required this.textColor,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          CustomPaint(
            size: Size(size, size),
            painter: _RingPainter(
              progress: percent / 100.0,
              strokeWidth: strokeWidth,
              trackColor: Colors.grey.withValues(alpha: 0.25),
              progressColor: SkilloraColors.amberPrimary,
            ),
          ),
          Text(
            '$percent%',
            style: TextStyle(
              fontWeight: FontWeight.w700,
              fontSize: size * 0.26,
              color: textColor,
            ),
          ),
        ],
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  final double progress;
  final double strokeWidth;
  final Color trackColor;
  final Color progressColor;

  _RingPainter({
    required this.progress,
    required this.strokeWidth,
    required this.trackColor,
    required this.progressColor,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final radius = (size.width - strokeWidth) / 2;
    final trackPaint = Paint()
      ..color = trackColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth;
    final progressPaint = Paint()
      ..color = progressColor
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeWidth = strokeWidth;

    canvas.drawCircle(center, radius, trackPaint);
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: radius),
      -math.pi / 2,
      2 * math.pi * progress.clamp(0.0, 1.0),
      false,
      progressPaint,
    );
  }

  @override
  bool shouldRepaint(covariant _RingPainter oldDelegate) =>
      oldDelegate.progress != progress;
}

/* -------------------------------------------------------------------------- */
/*                         SCREEN 0: LANDING OVERVIEW                         */
/* -------------------------------------------------------------------------- */

class LandingOverviewScreen extends StatelessWidget {
  final RoleTrack activeRole;
  final int readinessScore;
  final bool isDark;
  final VoidCallback onToggleTheme;
  final ValueChanged<RoleId> onSelectRole;
  final ValueChanged<int> onEnterWorkspace;
  final VoidCallback onOpenProfile;

  const LandingOverviewScreen({
    super.key,
    required this.activeRole,
    required this.readinessScore,
    required this.isDark,
    required this.onToggleTheme,
    required this.onSelectRole,
    required this.onEnterWorkspace,
    required this.onOpenProfile,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [
            _BrandLogoBox(size: 28),
            SizedBox(width: 8),
            Text('Skillora', style: TextStyle(fontWeight: FontWeight.w700)),
          ],
        ),
        actions: [
          IconButton(
            icon: Icon(isDark ? Icons.light_mode_outlined : Icons.dark_mode_outlined),
            onPressed: onToggleTheme,
          ),
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: FilledButton(
              style: FilledButton.styleFrom(
                backgroundColor: SkilloraColors.amberPrimary,
                foregroundColor: SkilloraColors.onAmber,
              ),
              onPressed: () => onEnterWorkspace(0),
              child: const Text('Get Started',
                  style: TextStyle(fontWeight: FontWeight.w700)),
            ),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          const Text(
            'Career Readiness & Skill Gap Platform',
            style: TextStyle(
              color: SkilloraColors.amberPrimary,
              fontWeight: FontWeight.w600,
              fontSize: 13,
            ),
          ),
          const SizedBox(height: 10),
          const Text(
            'Know exactly where you stand before you apply.',
            style: TextStyle(
              fontSize: 32,
              fontWeight: FontWeight.w800,
              height: 1.12,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            'Skillora compares your resume and profile against target job descriptions, highlights missing skills, builds a step-by-step learning roadmap, and prepares you with role-specific interview practice.',
            style: TextStyle(
              fontSize: 15,
              height: 1.5,
              color: isDark ? SkilloraColors.darkMuted : SkilloraColors.lightMuted,
            ),
          ),
          const SizedBox(height: 20),
          Wrap(
            spacing: 12,
            runSpacing: 12,
            children: [
              FilledButton.icon(
                style: FilledButton.styleFrom(
                  backgroundColor: SkilloraColors.amberPrimary,
                  foregroundColor: SkilloraColors.onAmber,
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
                ),
                onPressed: () => onEnterWorkspace(0),
                icon: const Icon(Icons.bolt),
                label: const Text('GET STARTED',
                    style: TextStyle(fontWeight: FontWeight.w800)),
              ),
              OutlinedButton.icon(
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: SkilloraColors.amberPrimary),
                  padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
                ),
                onPressed: () => onEnterWorkspace(1),
                icon: const Icon(Icons.north_east, color: SkilloraColors.amberPrimary),
                label: const Text('Explore Audit'),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Align(
            alignment: Alignment.centerLeft,
            child: TextButton(
              onPressed: onOpenProfile,
              child: const Text('Already have a demo account? Sign in'),
            ),
          ),
          const SizedBox(height: 20),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Sample Readiness Snapshot',
                    style: TextStyle(
                      color: SkilloraColors.amberPrimary,
                      fontWeight: FontWeight.w600,
                      fontSize: 12,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${activeRole.name} · Structured Gap Audit',
                    style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Readiness', style: TextStyle(fontSize: 12)),
                          Text(
                            '$readinessScore%',
                            style: const TextStyle(
                              fontSize: 26,
                              fontWeight: FontWeight.w800,
                              color: SkilloraColors.amberPrimary,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(width: 32),
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Milestones', style: TextStyle(fontSize: 12)),
                          Text(
                            '3 Stages',
                            style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700),
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 24),
          const Text(
            'Tailored to the exact role you are preparing for.',
            style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 12),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: kRoleTracks.map((r) {
              final selected = r.id == activeRole.id;
              return ChoiceChip(
                label: Text(r.name),
                selected: selected,
                selectedColor: SkilloraColors.amberPrimary,
                labelStyle: TextStyle(
                  color: selected ? SkilloraColors.onAmber : null,
                  fontWeight: FontWeight.w600,
                ),
                onSelected: (_) => onSelectRole(r.id),
              );
            }).toList(),
          ),
          const SizedBox(height: 16),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    activeRole.name,
                    style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 6),
                  Text(activeRole.benchmarkSummary),
                  const SizedBox(height: 14),
                  ...activeRole.competencies.take(4).map(
                        (c) => Padding(
                          padding: const EdgeInsets.symmetric(vertical: 6),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Expanded(
                                child: Text('${c.name} · ${c.category}',
                                    overflow: TextOverflow.ellipsis),
                              ),
                              Text(
                                'Target ${c.targetScore}%',
                                style: const TextStyle(
                                  color: SkilloraColors.amberPrimary,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      style: FilledButton.styleFrom(
                        backgroundColor: SkilloraColors.amberPrimary,
                        foregroundColor: SkilloraColors.onAmber,
                      ),
                      onPressed: () => onEnterWorkspace(1),
                      child: Text('Prepare for ${activeRole.name} →'),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                         SCREEN 1: DISCOVER DASHBOARD                       */
/* -------------------------------------------------------------------------- */

class DiscoverScreen extends StatelessWidget {
  final RoleTrack activeRole;
  final int readinessScore;
  final Map<String, bool> completedDeliverables;
  final bool profileSignedIn;
  final bool hasEvaluations;
  final ValueChanged<RoleId> onSelectRole;
  final ValueChanged<int> onNavigateTab;
  final VoidCallback onOpenProfile;

  const DiscoverScreen({
    super.key,
    required this.activeRole,
    required this.readinessScore,
    required this.completedDeliverables,
    required this.profileSignedIn,
    required this.hasEvaluations,
    required this.onSelectRole,
    required this.onNavigateTab,
    required this.onOpenProfile,
  });

  @override
  Widget build(BuildContext context) {
    final completedCount = activeRole.deliverables
        .where((d) => completedDeliverables[d.id] == true)
        .length;
    final totalCount = activeRole.deliverables.length;

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      children: [
        // Hero Welcome & Dial Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'REAL-TIME BENCHMARK',
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 1.0,
                        color: SkilloraColors.amberPrimary,
                      ),
                    ),
                    IconButton(
                      visualDensity: VisualDensity.compact,
                      icon: const Icon(Icons.tune, size: 20),
                      onPressed: onOpenProfile,
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                const Text(
                  'Know exactly where you stand before you apply.',
                  style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800, height: 1.18),
                ),
                const SizedBox(height: 6),
                Text(
                  'Automated skill gap telemetry calibrated against live senior engineer scorecards.',
                  style: TextStyle(
                    fontSize: 13,
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.72),
                  ),
                ),
                const SizedBox(height: 16),
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    children: [
                      _ReadinessRing(
                        percent: readinessScore,
                        textColor: Theme.of(context).colorScheme.onSurface,
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text(
                              'OVERALL READINESS',
                              style: TextStyle(fontSize: 10, letterSpacing: 0.8),
                            ),
                            Text(
                              activeRole.name,
                              style: const TextStyle(
                                  fontSize: 16, fontWeight: FontWeight.w700),
                            ),
                            const SizedBox(height: 2),
                            Row(
                              children: [
                                const Icon(Icons.flag_outlined,
                                    size: 14, color: SkilloraColors.amberPrimary),
                                const SizedBox(width: 4),
                                Text(
                                  '$completedCount of $totalCount Deliverables shipped',
                                  style: const TextStyle(
                                    fontSize: 12,
                                    color: SkilloraColors.amberPrimary,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                      IconButton.filled(
                        style: IconButton.styleFrom(
                          backgroundColor: SkilloraColors.amberPrimary,
                          foregroundColor: SkilloraColors.onAmber,
                        ),
                        onPressed: () => onNavigateTab(1),
                        icon: const Icon(Icons.arrow_forward),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),

        // Direct Actions
        const Padding(
          padding: EdgeInsets.symmetric(horizontal: 4),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('DIRECT ACTIONS',
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.9)),
              Text('Ready to test', style: TextStyle(fontSize: 11)),
            ],
          ),
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: _DirectActionTile(
                icon: Icons.upload_file,
                iconBg: SkilloraColors.amberPrimary,
                iconColor: SkilloraColors.onAmber,
                title: 'Audit Resume',
                subtitle: 'Instant check',
                onTap: () => onNavigateTab(1),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: _DirectActionTile(
                icon: Icons.play_circle_outline,
                iconBg: SkilloraColors.darkHigh,
                iconColor: SkilloraColors.skyTertiary,
                title: 'Mock Session',
                subtitle: 'Rubric mock',
                onTap: () => onNavigateTab(3),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: _DirectActionTile(
                icon: Icons.hub_outlined,
                iconBg: SkilloraColors.darkHigh,
                iconColor: SkilloraColors.amberSoft,
                title: 'Role Tracks',
                subtitle: '8 Available',
                onTap: () => onNavigateTab(2),
              ),
            ),
          ],
        ),
        const SizedBox(height: 18),

        // Active Target Track Horizontal Selector
        const Padding(
          padding: EdgeInsets.symmetric(horizontal: 4),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('ACTIVE TARGET TRACK',
                  style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.9)),
              Text('Switch',
                  style: TextStyle(
                      fontSize: 11,
                      color: SkilloraColors.amberPrimary,
                      fontWeight: FontWeight.w600)),
            ],
          ),
        ),
        const SizedBox(height: 8),
        SizedBox(
          height: 40,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            itemCount: kRoleTracks.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, idx) {
              final role = kRoleTracks[idx];
              final selected = role.id == activeRole.id;
              return ChoiceChip(
                avatar: selected
                    ? const Icon(Icons.check_circle, size: 16, color: SkilloraColors.onAmber)
                    : null,
                label: Text(role.name),
                selected: selected,
                selectedColor: SkilloraColors.amberPrimary,
                labelStyle: TextStyle(
                  color: selected ? SkilloraColors.onAmber : null,
                  fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
                ),
                onSelected: (_) => onSelectRole(role.id),
              );
            },
          ),
        ),
        const SizedBox(height: 18),

        // Skillora Studio Summary Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'ECOSYSTEM POWERHOUSE',
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            color: SkilloraColors.amberPrimary,
                          ),
                        ),
                        Text(
                          'Skillora Studio',
                          style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
                        ),
                      ],
                    ),
                    Icon(Icons.model_training, color: SkilloraColors.amberPrimary, size: 28),
                  ],
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    _StudioStatBox(value: '8', label: 'Target Roles'),
                    const SizedBox(width: 8),
                    _StudioStatBox(value: '40', label: 'Role Prompts'),
                    const SizedBox(width: 8),
                    _StudioStatBox(value: '3', label: 'Key Pillars'),
                  ],
                ),
                const SizedBox(height: 14),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    style: FilledButton.styleFrom(
                      backgroundColor: SkilloraColors.amberPrimary,
                      foregroundColor: SkilloraColors.onAmber,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    onPressed: () => onNavigateTab(1),
                    icon: const Icon(Icons.bolt),
                    label: const Text('Get Started Now',
                        style: TextStyle(fontWeight: FontWeight.w700)),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 18),

        // Preparation Protocol
        const Text(
          'The Preparation Protocol',
          style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 8),
        _ProtocolStepCard(
          number: '01',
          title: 'Build Your Profile',
          description:
              'Declare your career trajectory, core framework experience, and target tech tier.',
          status: profileSignedIn ? 'Completed' : 'Active',
          onTap: onOpenProfile,
        ),
        _ProtocolStepCard(
          number: '02',
          title: 'Upload & Compare',
          description:
              'Cross-reference your resume bullets against current tier-1 job specifications.',
          status: 'Active',
          onTap: () => onNavigateTab(1),
        ),
        _ProtocolStepCard(
          number: '03',
          title: 'Audit Skill Gaps',
          description:
              'Receive surgical feedback on syntax, system scale, and architectural omissions.',
          status: 'Ready',
          onTap: () => onNavigateTab(1),
        ),
        _ProtocolStepCard(
          number: '04',
          title: 'Execute & Rehearse',
          description:
              'Engage with targeted technical mock interviews with instant local scoring.',
          status: hasEvaluations ? 'Active' : 'Ready',
          onTap: () => onNavigateTab(3),
        ),
        const SizedBox(height: 12),

        // Weekly Insight
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Row(
              children: [
                CircleAvatar(
                  backgroundColor: SkilloraColors.amberPrimary.withValues(alpha: 0.15),
                  child: const Icon(Icons.lightbulb_outline,
                      color: SkilloraColors.amberPrimary),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Role insight: ${activeRole.weeklyInsight}',
                    style: const TextStyle(fontSize: 13),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _DirectActionTile extends StatelessWidget {
  final IconData icon;
  final Color iconBg;
  final Color iconColor;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _DirectActionTile({
    required this.icon,
    required this.iconBg,
    required this.iconColor,
    required this.title,
    required this.subtitle,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
          child: Column(
            children: [
              Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  color: iconBg,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(icon, color: iconColor, size: 22),
              ),
              const SizedBox(height: 8),
              Text(
                title,
                style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
                textAlign: TextAlign.center,
              ),
              Text(
                subtitle,
                style: TextStyle(
                  fontSize: 11,
                  color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.65),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _StudioStatBox extends StatelessWidget {
  final String value;
  final String label;
  const _StudioStatBox({required this.value, required this.label});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.06),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Column(
          children: [
            Text(
              value,
              style: const TextStyle(
                fontSize: 26,
                fontWeight: FontWeight.w800,
                color: SkilloraColors.amberPrimary,
              ),
            ),
            Text(label, style: const TextStyle(fontSize: 11)),
          ],
        ),
      ),
    );
  }
}

class _ProtocolStepCard extends StatelessWidget {
  final String number;
  final String title;
  final String description;
  final String status;
  final VoidCallback onTap;

  const _ProtocolStepCard({
    required this.number,
    required this.title,
    required this.description,
    required this.status,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 36,
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: SkilloraColors.amberPrimary.withValues(alpha: 0.16),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(
                  number,
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    color: SkilloraColors.amberPrimary,
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(title,
                            style: const TextStyle(
                                fontSize: 15, fontWeight: FontWeight.w700)),
                        Text(
                          status,
                          style: const TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: SkilloraColors.amberPrimary,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      description,
                      style: TextStyle(
                        fontSize: 13,
                        color: Theme.of(context)
                            .colorScheme
                            .onSurface
                            .withValues(alpha: 0.72),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                           SCREEN 2: SKILL GAP AUDIT                        */
/* -------------------------------------------------------------------------- */

class AuditScreen extends StatefulWidget {
  final RoleTrack activeRole;
  final List<Competency> competencies;
  final int readinessScore;
  final String? loadedFileName;
  final void Function(String resumeText, String fileName, String jdText) onApplyCalibration;
  final void Function(String competencyId, int newScore) onAdjustScore;
  final VoidCallback onPrepareRoadmap;

  const AuditScreen({
    super.key,
    required this.activeRole,
    required this.competencies,
    required this.readinessScore,
    required this.loadedFileName,
    required this.onApplyCalibration,
    required this.onAdjustScore,
    required this.onPrepareRoadmap,
  });

  @override
  State<AuditScreen> createState() => _AuditScreenState();
}

class _AuditScreenState extends State<AuditScreen> {
  String _filter = 'all'; // all | matched | partial | missing

  void _openCalibrationDialog(bool startOnJd) {
    final resumeCtrl = TextEditingController(text: widget.activeRole.sampleResumeText);
    final jdCtrl = TextEditingController(text: widget.activeRole.sampleJobDescription);
    int tab = startOnJd ? 1 : 0;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (ctx, setSheetState) {
            return Padding(
              padding: EdgeInsets.fromLTRB(
                20,
                16,
                20,
                MediaQuery.of(ctx).viewInsets.bottom + 24,
              ),
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Resume & JD Calibration — ${widget.activeRole.shortLabel}',
                      style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(height: 12),
                    SegmentedButton<int>(
                      segments: const [
                        ButtonSegment(value: 0, label: Text('Resume Text')),
                        ButtonSegment(value: 1, label: Text('Target JD')),
                      ],
                      selected: {tab},
                      onSelectionChanged: (s) => setSheetState(() => tab = s.first),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: tab == 0 ? resumeCtrl : jdCtrl,
                      maxLines: 6,
                      decoration: InputDecoration(
                        hintText: tab == 0
                            ? 'Paste resume bullets & skills...'
                            : 'Paste target job description...',
                        border: const OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 14),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton(
                        style: FilledButton.styleFrom(
                          backgroundColor: SkilloraColors.amberPrimary,
                          foregroundColor: SkilloraColors.onAmber,
                          padding: const EdgeInsets.symmetric(vertical: 14),
                        ),
                        onPressed: () {
                          widget.onApplyCalibration(
                            resumeCtrl.text,
                            'calibrated-resume.txt',
                            jdCtrl.text,
                          );
                          Navigator.pop(ctx);
                        },
                        child: const Text(
                          'Run Gap Calibration',
                          style: TextStyle(fontWeight: FontWeight.w700),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final matched =
        widget.competencies.where((c) => c.status == CompetencyStatus.matched).toList();
    final partial =
        widget.competencies.where((c) => c.status == CompetencyStatus.partial).toList();
    final missing =
        widget.competencies.where((c) => c.status == CompetencyStatus.missing).toList();

    final visible = _filter == 'matched'
        ? matched
        : _filter == 'partial'
            ? partial
            : _filter == 'missing'
                ? missing
                : widget.competencies;

    final targetAvg = (widget.competencies.fold<int>(0, (a, c) => a + c.targetScore) /
            math.max(1, widget.competencies.length))
        .round();

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      children: [
        // Role Header Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        Icon(Icons.terminal, color: SkilloraColors.amberPrimary, size: 18),
                        SizedBox(width: 6),
                        Text(
                          'TARGET BENCHMARK',
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            color: SkilloraColors.amberPrimary,
                          ),
                        ),
                      ],
                    ),
                    Text('Live Audit', style: TextStyle(fontSize: 12)),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  widget.activeRole.name,
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 6),
                Text(
                  widget.activeRole.benchmarkSummary,
                  style: TextStyle(
                    fontSize: 13,
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.72),
                  ),
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color:
                              Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('READINESS FIT', style: TextStyle(fontSize: 10)),
                            const SizedBox(height: 2),
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.baseline,
                              textBaseline: TextBaseline.alphabetic,
                              children: [
                                Text(
                                  '${widget.readinessScore}%',
                                  style: const TextStyle(
                                    fontSize: 26,
                                    fontWeight: FontWeight.w800,
                                    color: SkilloraColors.amberPrimary,
                                  ),
                                ),
                                const SizedBox(width: 4),
                                Text('/ $targetAvg% target',
                                    style: const TextStyle(fontSize: 11)),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color:
                              Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('AUDIT STATUS', style: TextStyle(fontSize: 10)),
                            const SizedBox(height: 8),
                            Text(
                              '${missing.length + partial.length} Gaps to Close',
                              style: const TextStyle(
                                  fontSize: 15, fontWeight: FontWeight.w700),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),

        // Resume & JD Calibration Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Resume & JD Calibration',
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                    ),
                    Text(
                      widget.loadedFileName != null ? 'CALIBRATED' : 'SYNC READY',
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: SkilloraColors.amberPrimary,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  'Paste your resume or target Job Description to recalibrate skill match scores.',
                  style: TextStyle(
                    fontSize: 13,
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.72),
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () => _openCalibrationDialog(false),
                        icon: const Icon(Icons.upload_file,
                            size: 18, color: SkilloraColors.amberPrimary),
                        label: const Text('Upload Resume'),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () => _openCalibrationDialog(true),
                        icon: const Icon(Icons.content_paste,
                            size: 18, color: SkilloraColors.amberPrimary),
                        label: const Text('Paste Target JD'),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 18),

        // Filter Chips
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Competency Audit',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            Text('${widget.competencies.length} Metrics',
                style: const TextStyle(fontSize: 12)),
          ],
        ),
        const SizedBox(height: 10),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              _FilterChipButton(
                label: 'All (${widget.competencies.length})',
                selected: _filter == 'all',
                onTap: () => setState(() => _filter = 'all'),
              ),
              const SizedBox(width: 8),
              _FilterChipButton(
                label: 'Matched (${matched.length})',
                selected: _filter == 'matched',
                onTap: () => setState(() => _filter = 'matched'),
              ),
              const SizedBox(width: 8),
              _FilterChipButton(
                label: 'Partial (${partial.length})',
                selected: _filter == 'partial',
                onTap: () => setState(() => _filter = 'partial'),
              ),
              const SizedBox(width: 8),
              _FilterChipButton(
                label: 'Missing (${missing.length})',
                selected: _filter == 'missing',
                onTap: () => setState(() => _filter = 'missing'),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // Competency Cards
        ...visible.map((comp) {
          final isMissing = comp.status == CompetencyStatus.missing;
          final isMatched = comp.status == CompetencyStatus.matched;
          final delta = comp.currentScore - comp.targetScore;
          final accentColor = isMissing
              ? SkilloraColors.coralError
              : isMatched
                  ? SkilloraColors.amberPrimary
                  : Theme.of(context).colorScheme.onSurface;

          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              comp.name,
                              style: const TextStyle(
                                  fontSize: 15, fontWeight: FontWeight.w700),
                            ),
                            Text(
                              comp.category,
                              style: TextStyle(
                                fontSize: 11,
                                color: Theme.of(context)
                                    .colorScheme
                                    .onSurface
                                    .withValues(alpha: 0.65),
                              ),
                            ),
                          ],
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            '${comp.currentScore}%',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                              color: accentColor,
                            ),
                          ),
                          Text('Target ${comp.targetScore}%',
                              style: const TextStyle(fontSize: 11)),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  ClipRRect(
                    borderRadius: BorderRadius.circular(6),
                    child: LinearProgressIndicator(
                      minHeight: 7,
                      value: comp.currentScore / 100.0,
                      backgroundColor: Colors.grey.withValues(alpha: 0.2),
                      valueColor: AlwaysStoppedAnimation(
                        isMissing ? SkilloraColors.coralError : SkilloraColors.amberPrimary,
                      ),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(comp.summary,
                            style: const TextStyle(fontSize: 12),
                            overflow: TextOverflow.ellipsis),
                      ),
                      Text(
                        delta >= 0 ? '+$delta% Above' : '$delta% Gap',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: isMissing
                              ? SkilloraColors.coralError
                              : SkilloraColors.amberPrimary,
                        ),
                      ),
                    ],
                  ),
                  Slider(
                    value: comp.currentScore.toDouble(),
                    min: 10,
                    max: 100,
                    activeColor: SkilloraColors.amberPrimary,
                    onChanged: (v) => widget.onAdjustScore(comp.id, v.round()),
                  ),
                ],
              ),
            ),
          );
        }),
        const SizedBox(height: 10),

        // Bottom Target Path Ready Banner
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Target Path Ready',
                  style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 4),
                Text(
                  'Follow ordered milestones targeted specifically at your ${widget.activeRole.name} skill gaps.',
                  style: const TextStyle(fontSize: 13),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    style: FilledButton.styleFrom(
                      backgroundColor: SkilloraColors.amberPrimary,
                      foregroundColor: SkilloraColors.onAmber,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    onPressed: widget.onPrepareRoadmap,
                    icon: const Icon(Icons.arrow_forward),
                    label: Text(
                      'Prepare for ${widget.activeRole.name}',
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _FilterChipButton extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _FilterChipButton({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label),
      selected: selected,
      selectedColor: SkilloraColors.amberPrimary,
      labelStyle: TextStyle(
        color: selected ? SkilloraColors.onAmber : null,
        fontWeight: FontWeight.w600,
        fontSize: 12,
      ),
      onSelected: (_) => onTap(),
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                         SCREEN 3: LEARNING ROADMAP                         */
/* -------------------------------------------------------------------------- */

class RoadmapScreen extends StatefulWidget {
  final RoleTrack activeRole;
  final Map<String, bool> completedDeliverables;
  final ValueChanged<RoadmapDeliverable> onToggleDeliverable;
  final void Function(String title, String message) onShowToast;

  const RoadmapScreen({
    super.key,
    required this.activeRole,
    required this.completedDeliverables,
    required this.onToggleDeliverable,
    required this.onShowToast,
  });

  @override
  State<RoadmapScreen> createState() => _RoadmapScreenState();
}

class _RoadmapScreenState extends State<RoadmapScreen> {
  int _selectedLevel = 2;

  void _openDeliverableDetails(RoadmapDeliverable deliv) {
    final done = widget.completedDeliverables[deliv.id] == true;
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'LEVEL 0${deliv.level} · +${deliv.xp} XP',
              style: const TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: SkilloraColors.amberPrimary,
              ),
            ),
            const SizedBox(height: 6),
            Text(deliv.title,
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
            const SizedBox(height: 8),
            Text(deliv.deliverableSummary, style: const TextStyle(fontSize: 13)),
            const SizedBox(height: 14),
            ...deliv.checklist.map(
              (item) => Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.check, size: 18, color: SkilloraColors.amberPrimary),
                    const SizedBox(width: 8),
                    Expanded(child: Text(item, style: const TextStyle(fontSize: 13))),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                style: FilledButton.styleFrom(
                  backgroundColor: SkilloraColors.amberPrimary,
                  foregroundColor: SkilloraColors.onAmber,
                ),
                onPressed: () {
                  widget.onToggleDeliverable(deliv);
                  Navigator.pop(ctx);
                },
                child: Text(done ? 'Mark In Progress' : 'Complete (+${deliv.xp} XP)'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final all = widget.activeRole.deliverables;
    final completedCount =
        all.where((d) => widget.completedDeliverables[d.id] == true).length;
    final pct = ((completedCount / math.max(1, all.length)) * 100).round();
    final levelItems = all.where((d) => d.level == _selectedLevel).toList();
    final displayItems = levelItems.isEmpty ? all : levelItems;

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'TARGET TRACK',
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: SkilloraColors.amberPrimary,
                      ),
                    ),
                    Text('Production Standard', style: TextStyle(fontSize: 12)),
                  ],
                ),
                const SizedBox(height: 6),
                Text(
                  widget.activeRole.name,
                  style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800),
                ),
                Text(widget.activeRole.jobCountLabel,
                    style: const TextStyle(fontSize: 12)),
                const SizedBox(height: 14),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    children: [
                      _ReadinessRing(
                        percent: pct,
                        size: 50,
                        strokeWidth: 4,
                        textColor: SkilloraColors.amberPrimary,
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Stage $_selectedLevel of 3 Active',
                              style: const TextStyle(fontWeight: FontWeight.w700),
                            ),
                            Text(
                              '$completedCount of ${all.length} Deliverables shipped',
                              style: const TextStyle(fontSize: 12),
                            ),
                          ],
                        ),
                      ),
                      IconButton(
                        onPressed: () => widget.onShowToast(
                          'Roadmap Synced',
                          'Verified $completedCount deliverables against profile.',
                        ),
                        icon: const Icon(Icons.sync),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),

        const Text('MILESTONE TRAJECTORY',
            style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 0.9)),
        const SizedBox(height: 8),
        Row(
          children: [
            _LevelTab(
              code: 'LVL 01',
              title: 'Core Basics',
              selected: _selectedLevel == 1,
              onTap: () => setState(() => _selectedLevel = 1),
            ),
            const SizedBox(width: 8),
            _LevelTab(
              code: 'LVL 02',
              title: 'Production',
              selected: _selectedLevel == 2,
              onTap: () => setState(() => _selectedLevel = 2),
            ),
            const SizedBox(width: 8),
            _LevelTab(
              code: 'LVL 03',
              title: 'Architecture',
              selected: _selectedLevel == 3,
              onTap: () => setState(() => _selectedLevel = 3),
            ),
          ],
        ),
        const SizedBox(height: 16),

        Text(
          'Level 0$_selectedLevel Deliverables (${displayItems.length})',
          style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 8),
        ...displayItems.map((deliv) {
          final done = widget.completedDeliverables[deliv.id] == true;
          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Checkbox(
                        value: done,
                        activeColor: SkilloraColors.amberPrimary,
                        checkColor: SkilloraColors.onAmber,
                        onChanged: (_) => widget.onToggleDeliverable(deliv),
                      ),
                      Expanded(
                        child: InkWell(
                          onTap: () => _openDeliverableDetails(deliv),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                deliv.title,
                                style: TextStyle(
                                  fontSize: 15,
                                  fontWeight: FontWeight.w700,
                                  decoration:
                                      done ? TextDecoration.lineThrough : null,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(deliv.description,
                                  style: const TextStyle(fontSize: 12)),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        done ? 'Completed · ${deliv.estimateLabel}' : deliv.estimateLabel,
                        style: TextStyle(
                          fontSize: 11,
                          color: done
                              ? SkilloraColors.skyTertiary
                              : SkilloraColors.amberPrimary,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      TextButton(
                        onPressed: () => _openDeliverableDetails(deliv),
                        child: Text(deliv.prLabel ?? '+${deliv.xp} Readiness XP'),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        }),
        const SizedBox(height: 10),

        SizedBox(
          width: double.infinity,
          child: FilledButton.icon(
            style: FilledButton.styleFrom(
              backgroundColor: SkilloraColors.amberPrimary,
              foregroundColor: SkilloraColors.onAmber,
              padding: const EdgeInsets.symmetric(vertical: 14),
            ),
            onPressed: () {
              final next = all.firstWhere(
                (d) => widget.completedDeliverables[d.id] != true,
                orElse: () => all.first,
              );
              _openDeliverableDetails(next);
            },
            icon: const Icon(Icons.rocket_launch),
            label: const Text('Start Next Deliverable',
                style: TextStyle(fontWeight: FontWeight.w700)),
          ),
        ),
        const SizedBox(height: 8),
        SizedBox(
          width: double.infinity,
          child: OutlinedButton.icon(
            onPressed: () => widget.onShowToast(
              'Checklist Generated',
              'Prepared ${widget.activeRole.shortLabel} verified progress checklist.',
            ),
            icon: const Icon(Icons.file_download_outlined),
            label: const Text('Download Verified Progress Checklist'),
          ),
        ),
      ],
    );
  }
}

class _LevelTab extends StatelessWidget {
  final String code;
  final String title;
  final bool selected;
  final VoidCallback onTap;

  const _LevelTab({
    required this.code,
    required this.title,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Card(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(
            color: selected
                ? SkilloraColors.amberPrimary
                : Colors.grey.withValues(alpha: 0.25),
            width: selected ? 1.5 : 1,
          ),
        ),
        child: InkWell(
          borderRadius: BorderRadius.circular(12),
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.all(10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  code,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: selected ? SkilloraColors.amberPrimary : null,
                  ),
                ),
                const SizedBox(height: 4),
                Text(title,
                    style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                    overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                        SCREEN 4: INTERVIEW PRACTICE                        */
/* -------------------------------------------------------------------------- */

class InterviewScreen extends StatefulWidget {
  final RoleTrack activeRole;
  final Map<String, String> drafts;
  final Map<String, bool> savedPromptIds;
  final List<EvaluatedPractice> evaluations;
  final void Function(String promptId, String value) onDraftChanged;
  final ValueChanged<String> onToggleSaved;
  final ValueChanged<EvaluatedPractice> onAddEvaluation;
  final void Function(String title, String message) onShowToast;

  const InterviewScreen({
    super.key,
    required this.activeRole,
    required this.drafts,
    required this.savedPromptIds,
    required this.evaluations,
    required this.onDraftChanged,
    required this.onToggleSaved,
    required this.onAddEvaluation,
    required this.onShowToast,
  });

  @override
  State<InterviewScreen> createState() => _InterviewScreenState();
}

class _InterviewScreenState extends State<InterviewScreen> {
  String _selectedCategory = 'All Prompts';
  late String _selectedPromptId;
  bool _workspaceOpen = false;
  final TextEditingController _draftCtrl = TextEditingController();

  @override
  void initState() {
    super.initState();
    _selectedPromptId = widget.activeRole.prompts.last.id;
    _draftCtrl.text = widget.drafts[_selectedPromptId] ?? '';
  }

  @override
  void didUpdateWidget(covariant InterviewScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.activeRole.id != widget.activeRole.id) {
      _selectedCategory = 'All Prompts';
      _selectedPromptId = widget.activeRole.prompts.last.id;
      _draftCtrl.text = widget.drafts[_selectedPromptId] ?? '';
      _workspaceOpen = false;
    }
  }

  @override
  void dispose() {
    _draftCtrl.dispose();
    super.dispose();
  }

  void _openMockSessionDialog() {
    showDialog(
      context: context,
      builder: (_) => _MockSessionDialog(
        role: widget.activeRole,
        onComplete: widget.onAddEvaluation,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final categories = [
      'All Prompts',
      ...widget.activeRole.prompts.map((p) => p.category).toSet(),
    ];

    final filtered = _selectedCategory == 'All Prompts'
        ? widget.activeRole.prompts
        : widget.activeRole.prompts
            .where((p) => p.category == _selectedCategory)
            .toList();

    final activePrompt = filtered.firstWhere(
      (p) => p.id == _selectedPromptId,
      orElse: () => filtered.first,
    );

    final wordCount = _draftCtrl.text
        .trim()
        .split(RegExp(r'\s+'))
        .where((w) => w.isNotEmpty)
        .length;

    final masteredCount =
        widget.evaluations.where((e) => e.score >= 75).map((e) => e.promptId).toSet().length;

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      children: [
        const Row(
          children: [
            Icon(Icons.terminal, size: 18, color: SkilloraColors.amberPrimary),
            SizedBox(width: 6),
            Text(
              'TECHNICAL STUDIO',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: SkilloraColors.amberPrimary,
              ),
            ),
          ],
        ),
        const SizedBox(height: 4),
        Text(
          '${widget.activeRole.name} Studio',
          style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800),
        ),
        const SizedBox(height: 4),
        const Text(
          'Practice structured written answers with instant local rubric evaluations.',
          style: TextStyle(fontSize: 13),
        ),
        const SizedBox(height: 14),

        // Stats Row
        Row(
          children: [
            Expanded(
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('TARGET POOL', style: TextStyle(fontSize: 10)),
                      const SizedBox(height: 4),
                      const Text(
                        '40 Prompts',
                        style: TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.w800,
                          color: SkilloraColors.amberPrimary,
                        ),
                      ),
                      Text('${widget.activeRole.prompts.length} in track',
                          style: const TextStyle(fontSize: 11)),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('MASTERED', style: TextStyle(fontSize: 10)),
                      const SizedBox(height: 4),
                      Text(
                        '$masteredCount / ${widget.activeRole.prompts.length}',
                        style: const TextStyle(
                            fontSize: 22, fontWeight: FontWeight.w800),
                      ),
                      const SizedBox(height: 6),
                      LinearProgressIndicator(
                        value: (masteredCount /
                                math.max(1, widget.activeRole.prompts.length))
                            .clamp(0.1, 1.0),
                        backgroundColor: Colors.grey.withValues(alpha: 0.2),
                        valueColor:
                            const AlwaysStoppedAnimation(SkilloraColors.amberPrimary),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // Category Filter Row
        SizedBox(
          height: 38,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            itemCount: categories.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, idx) {
              final cat = categories[idx];
              return _FilterChipButton(
                label: cat,
                selected: _selectedCategory == cat,
                onTap: () => setState(() => _selectedCategory = cat),
              );
            },
          ),
        ),
        const SizedBox(height: 14),

        // Active Prompt Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      '${activePrompt.numberLabel} · ${activePrompt.frequencyLabel}',
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: SkilloraColors.amberPrimary,
                      ),
                    ),
                    Text(activePrompt.category, style: const TextStyle(fontSize: 11)),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  activePrompt.question,
                  style: const TextStyle(
                      fontSize: 18, fontWeight: FontWeight.w700, height: 1.3),
                ),
                const SizedBox(height: 14),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'CORE CONCEPTS EXPECTED',
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: SkilloraColors.amberPrimary,
                        ),
                      ),
                      const SizedBox(height: 8),
                      ...activePrompt.expectedConcepts.map(
                        (c) => Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Icon(Icons.check,
                                  size: 16, color: SkilloraColors.amberPrimary),
                              const SizedBox(width: 8),
                              Expanded(child: Text(c, style: const TextStyle(fontSize: 12))),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: FilledButton.icon(
                        style: FilledButton.styleFrom(
                          backgroundColor: SkilloraColors.amberPrimary,
                          foregroundColor: SkilloraColors.onAmber,
                          padding: const EdgeInsets.symmetric(vertical: 12),
                        ),
                        onPressed: () =>
                            setState(() => _workspaceOpen = !_workspaceOpen),
                        icon: const Icon(Icons.edit_note),
                        label: Text(
                          _workspaceOpen ? 'Hide Draft Studio' : 'Write Answer',
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    OutlinedButton.icon(
                      onPressed: () => widget.onToggleSaved(activePrompt.id),
                      icon: Icon(
                        (widget.savedPromptIds[activePrompt.id] ?? false)
                            ? Icons.bookmark
                            : Icons.bookmark_border,
                        color: SkilloraColors.amberPrimary,
                      ),
                      label: const Text('Save'),
                    ),
                  ],
                ),
                if (_workspaceOpen) ...[
                  const SizedBox(height: 14),
                  const Divider(),
                  const SizedBox(height: 8),
                  TextField(
                    controller: _draftCtrl,
                    maxLines: 5,
                    onChanged: (val) {
                      setState(() {});
                      widget.onDraftChanged(activePrompt.id, val);
                    },
                    decoration: InputDecoration(
                      hintText: activePrompt.sampleStructure,
                      border: const OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('Word count: $wordCount · Min 120',
                          style: const TextStyle(fontSize: 12)),
                      FilledButton(
                        style: FilledButton.styleFrom(
                          backgroundColor: SkilloraColors.amberPrimary,
                          foregroundColor: SkilloraColors.onAmber,
                        ),
                        onPressed: () {
                          if (wordCount < 8) {
                            widget.onShowToast(
                              'Draft Too Short',
                              'Write at least 8 words before running local rubric.',
                            );
                            return;
                          }
                          final ev = evaluateInterviewAnswer(
                            roleId: widget.activeRole.id,
                            prompt: activePrompt,
                            rawAnswer: _draftCtrl.text,
                          );
                          widget.onAddEvaluation(ev);
                        },
                        child: const Text('Run Local Rubric'),
                      ),
                    ],
                  ),
                ],
              ],
            ),
          ),
        ),
        const SizedBox(height: 18),

        // Recent Practice & Rubrics
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Recent Practice & Rubrics',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            Text('${widget.evaluations.length} Evaluated',
                style: const TextStyle(fontSize: 12)),
          ],
        ),
        const SizedBox(height: 8),
        ...widget.evaluations.take(3).map((ev) {
          final strong = ev.score >= 75;
          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        ev.promptNumber,
                        style: const TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: SkilloraColors.amberPrimary,
                        ),
                      ),
                      Text(
                        strong ? 'Strong (${ev.score}%)' : 'Review (${ev.score}%)',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: strong
                              ? SkilloraColors.emeraldGood
                              : SkilloraColors.amberPrimary,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(ev.question,
                      style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 6),
                  Text(ev.feedbackSummary, style: const TextStyle(fontSize: 12)),
                ],
              ),
            ),
          );
        }),
        const SizedBox(height: 10),

        // 15-Minute Mock Session Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'RAPID ASSESSMENT',
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: SkilloraColors.amberPrimary,
                  ),
                ),
                const SizedBox(height: 4),
                const Text('15-Minute Mock Session',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                const SizedBox(height: 4),
                Text(
                  'Simulate a timed ${widget.activeRole.shortLabel} interview cycle with rubric-graded prompts.',
                  style: const TextStyle(fontSize: 13),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    style: FilledButton.styleFrom(
                      backgroundColor: SkilloraColors.amberPrimary,
                      foregroundColor: SkilloraColors.onAmber,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    onPressed: _openMockSessionDialog,
                    icon: const Icon(Icons.play_arrow),
                    label: const Text('Start 15-Minute Mock Session',
                        style: TextStyle(fontWeight: FontWeight.w700)),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _MockSessionDialog extends StatefulWidget {
  final RoleTrack role;
  final ValueChanged<EvaluatedPractice> onComplete;

  const _MockSessionDialog({required this.role, required this.onComplete});

  @override
  State<_MockSessionDialog> createState() => _MockSessionDialogState();
}

class _MockSessionDialogState extends State<_MockSessionDialog> {
  int _secondsLeft = 15 * 60;
  int _idx = 0;
  late Timer _timer;
  final Map<String, TextEditingController> _controllers = {};

  @override
  void initState() {
    super.initState();
    for (final p in widget.role.prompts.take(3)) {
      _controllers[p.id] = TextEditingController();
    }
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted && _secondsLeft > 0) {
        setState(() => _secondsLeft--);
      }
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    for (final c in _controllers.values) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final prompts = widget.role.prompts.take(3).toList();
    final current = prompts[_idx];
    final mins = (_secondsLeft ~/ 60).toString().padLeft(2, '0');
    final secs = (_secondsLeft % 60).toString().padLeft(2, '0');

    return AlertDialog(
      title: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          const Text('Mock Session', style: TextStyle(fontWeight: FontWeight.w700)),
          Text(
            '$mins:$secs',
            style: const TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              color: SkilloraColors.amberPrimary,
            ),
          ),
        ],
      ),
      content: SizedBox(
        width: 420,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Question ${_idx + 1} of ${prompts.length} · ${current.category}',
                style: const TextStyle(fontSize: 12)),
            const SizedBox(height: 8),
            Text(current.question,
                style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600)),
            const SizedBox(height: 12),
            TextField(
              controller: _controllers[current.id],
              maxLines: 5,
              decoration: const InputDecoration(
                hintText: 'Write your structured answer...',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Exit'),
        ),
        if (_idx < prompts.length - 1)
          FilledButton(
            onPressed: () => setState(() => _idx++),
            child: const Text('Next'),
          )
        else
          FilledButton(
            style: FilledButton.styleFrom(
              backgroundColor: SkilloraColors.amberPrimary,
              foregroundColor: SkilloraColors.onAmber,
            ),
            onPressed: () {
              for (final p in prompts) {
                final text = _controllers[p.id]?.text.trim() ?? '';
                if (text.length > 10) {
                  widget.onComplete(
                    evaluateInterviewAnswer(
                      roleId: widget.role.id,
                      prompt: p,
                      rawAnswer: text,
                      evaluatedAt: 'Mock Session',
                    ),
                  );
                }
              }
              Navigator.pop(context);
            },
            child: const Text('Finish & Score'),
          ),
      ],
    );
  }
}
