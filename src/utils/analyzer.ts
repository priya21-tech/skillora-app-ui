import { Competency, InterviewPrompt, RoleTrack } from '../types/skillora';

/**
 * Computes updated competency scores from resume text and optional job description text.
 */
export function calibrateCompetenciesFromText(
  role: RoleTrack,
  resumeText: string,
  jdText: string,
  customSkills: string[]
): Record<string, number> {
  const normalizedResume = `${resumeText} ${customSkills.join(' ')}`.toLowerCase();
  const normalizedJd = jdText.toLowerCase();

  const updated: Record<string, number> = {};

  role.competencies.forEach((comp: Competency) => {
    const matchedKeywords = comp.keywords.filter((kw) => normalizedResume.includes(kw.toLowerCase()));
    const jdKeywords = comp.keywords.filter((kw) => normalizedJd.includes(kw.toLowerCase()));

    const resumeRatio = matchedKeywords.length / Math.max(1, Math.min(4, comp.keywords.length));
    // Blend baseline benchmark with parsed evidence
    let calibrated = Math.round(35 + resumeRatio * 58);

    // If the JD specifically emphasizes keywords the resume lacks, surface a sharper gap
    if (jdKeywords.length > 0 && matchedKeywords.length === 0) {
      calibrated = Math.min(calibrated, 42);
    } else if (jdKeywords.length > 0 && matchedKeywords.length >= 2) {
      calibrated = Math.min(96, calibrated + 6);
    }

    updated[comp.id] = Math.max(25, Math.min(97, calibrated));
  });

  return updated;
}

/**
 * Evaluates a written interview answer against the prompt's rubric keywords and structural depth.
 */
export function evaluateInterviewAnswer(prompt: InterviewPrompt, rawAnswer: string) {
  const answer = rawAnswer.trim();
  const lower = answer.toLowerCase();
  const words = answer.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const coveredConcepts: string[] = [];
  const missedConcepts: string[] = [];

  prompt.expectedConcepts.forEach((concept, idx) => {
    const kwGroup = prompt.conceptKeywords[idx] ?? [];
    const hits = kwGroup.filter((kw) => lower.includes(kw.toLowerCase())).length;
    if (hits >= 1) {
      coveredConcepts.push(concept);
    } else {
      missedConcepts.push(concept);
    }
  });

  const conceptScore =
    (coveredConcepts.length / Math.max(1, prompt.expectedConcepts.length)) * 70;
  const depthScore = Math.min(20, (wordCount / 120) * 20);
  const structureBonus = /\d\.|first|second|finally|trade-?off|for example/i.test(answer) ? 10 : 4;

  const score = Math.max(18, Math.min(98, Math.round(conceptScore + depthScore + structureBonus)));

  let feedbackSummary = '';
  if (coveredConcepts.length === prompt.expectedConcepts.length && wordCount >= 80) {
    feedbackSummary =
      'Strong structured coverage across all core rubric expectations with clear technical depth.';
  } else if (coveredConcepts.length > 0) {
    const firstMissed = missedConcepts[0] ? ` Missed: ${missedConcepts[0]}.` : '';
    feedbackSummary = `Addressed ${coveredConcepts.length} of ${prompt.expectedConcepts.length} core concepts.${firstMissed}`;
  } else {
    feedbackSummary =
      'Response is too brief or misses expected technical mechanisms. Review the core concepts checklist and expand with concrete implementation steps.';
  }

  return {
    score,
    wordCount,
    coveredConcepts,
    missedConcepts,
    feedbackSummary,
  };
}

/**
 * Best-effort client-side file text extraction for .txt, .md, .pdf, and .docx.
 */
export async function extractTextFromResumeFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith('.txt') || name.endsWith('.md') || name.endsWith('.csv') || name.endsWith('.json')) {
    return await file.text();
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);

  // Extract readable ASCII/UTF-8 words from binary PDF/DOCX containers as fallback
  const readableRuns = decoded.match(/[A-Za-z0-9+#./\-(),:; ]{4,}/g) ?? [];
  const cleaned = readableRuns
    .filter((chunk) => !/^(obj|endobj|stream|endstream|xref|trailer|xml|rels)$/i.test(chunk.trim()))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleaned.length > 40) {
    return cleaned.slice(0, 8000);
  }

  return `Uploaded file: ${file.name}. Paste full resume bullets below for deeper keyword matching.`;
}

/**
 * Triggers a client-side Markdown checklist download of the active role roadmap.
 */
export function downloadRoadmapChecklist(role: RoleTrack, completedMap: Record<string, boolean>) {
  const completedCount = role.deliverables.filter((d) => completedMap[d.id]).length;
  const lines: string[] = [
    `# Skillora Verified Progress Checklist — ${role.name}`,
    `Generated: ${new Date().toLocaleDateString()}`,
    `Progress: ${completedCount} of ${role.deliverables.length} deliverables completed`,
    '',
  ];

  ([1, 2, 3] as const).forEach((lvl) => {
    const lvlTitle =
      lvl === 1 ? 'Level 01 — Core Basics' : lvl === 2 ? 'Level 02 — Production Patterns' : 'Level 03 — Architecture';
    lines.push(`## ${lvlTitle}`);
    role.deliverables
      .filter((d) => d.level === lvl)
      .forEach((d) => {
        const done = completedMap[d.id] ? 'x' : ' ';
        lines.push(`- [${done}] **${d.title}** (+${d.xp} XP) — ${d.description}`);
        d.checklist.forEach((item) => {
          lines.push(`  - [${done}] ${item}`);
        });
      });
    lines.push('');
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `skillora-${role.id}-checklist.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
