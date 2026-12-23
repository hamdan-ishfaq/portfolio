'use client';

import { ViewTransition } from 'react';
import { ClausePiles } from '@/components/public/ClausePiles';
import { LoadBoard } from '@/components/public/LoadBoard';
import { MatchBars } from '@/components/public/MatchBars';
import { RetrievalDiagram } from '@/components/public/RetrievalDiagram';
import type { ResolvedCaseStudy } from '@/lib/content/profile';

const FIGURES = {
  clauses: ClausePiles,
  loads: LoadBoard,
  matches: MatchBars,
  retrieval: RetrievalDiagram,
};

/**
 * The figure that shows a project's result. It has one name on the home page and the case study,
 * so opening a project carries it across, and going back returns it.
 */
export function StudyFigure({ slug, figure }: Pick<ResolvedCaseStudy, 'slug' | 'figure'>) {
  if (!figure) return null;
  const Figure = FIGURES[figure];
  return (
    <ViewTransition name={`study-figure-${slug}`} share="morph" default="none">
      <div className="study-media">
        <Figure />
      </div>
    </ViewTransition>
  );
}
