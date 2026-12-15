'use client';

import type { Project } from '../data/projects-data';
import { monoStyles } from '../lib/typography';
import ScrollStack from './ScrollStack';

type SectionKey =
  | 'contextAndProblem'
  | 'constraintsAndStakes'
  | 'discoveryAndInsight'
  | 'optionsTradeoffsAndDecisions'
  | 'solutionAndExecution'
  | 'outcomesMetricsAndEvidence'
  | 'reflectionAndLessonsLearned';

const sections: { key: SectionKey; label: string; shortLabel: string }[] = [
  { key: 'contextAndProblem', label: 'Context & Problem', shortLabel: 'Context' },
  { key: 'constraintsAndStakes', label: 'Constraints & Stakes', shortLabel: 'Constraints' },
  { key: 'discoveryAndInsight', label: 'Discovery & Insight', shortLabel: 'Discovery' },
  { key: 'optionsTradeoffsAndDecisions', label: 'Options, Tradeoffs, and Decisions', shortLabel: 'Tradeoffs' },
  { key: 'solutionAndExecution', label: 'Solution & Execution', shortLabel: 'Solution' },
  { key: 'outcomesMetricsAndEvidence', label: 'Outcomes, Metrics, and Evidence', shortLabel: 'Outcomes' },
  { key: 'reflectionAndLessonsLearned', label: 'Reflection & Lessons Learned', shortLabel: 'Reflection' },
];

function SectionCard({ label, content, step, total }: { label: string; content: string; step: number; total: number }) {
  return (
    <div className="min-h-[15rem] sm:min-h-[13.5rem] flex flex-col justify-center bg-paper p-6 sm:p-8 ring-1 ring-rule-hi shadow-[0_-8px_18px_-14px_rgba(0,0,0,0.28)]">
      <p className={`${monoStyles.eyebrow} mb-3 text-signal`}>
        {String(step).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      <h3 className="font-bold text-lg sm:text-xl mb-4 text-ink">{label}</h3>
      <p className="text-muted text-sm sm:text-base leading-relaxed">{content}</p>
    </div>
  );
}

type ProjectStoryTimelineProps = {
  project: Project;
};

/** The case study as a pinned card stack; see ScrollStack. */
export default function ProjectStoryTimeline({ project }: ProjectStoryTimelineProps) {
  return (
    <ScrollStack
      railAriaLabel="Jump to case study section"
      items={sections.map(({ key, label, shortLabel }, index) => ({
        key,
        railLabel: shortLabel,
        content: <SectionCard label={label} content={project[key]} step={index + 1} total={sections.length} />,
      }))}
    />
  );
}
