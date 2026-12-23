'use client';

import { ViewTransition } from 'react';
import Image from 'next/image';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { StudyVideo } from '@/components/public/StudyVideo';
import { RetrievalDiagram } from '@/components/public/RetrievalDiagram';

type StudyMediaProps = {
  project: Pick<ResolvedCaseStudy, 'slug' | 'title' | 'stage' | 'video' | 'cover_image_url'>;
  /** The panel on the home page fills its frame; the case study shows the whole picture. */
  fill?: boolean;
  preload?: boolean;
};

/**
 * The picture of a project: its recording, screenshot or diagram. It carries the same name on
 * the home page and the case study, so opening a project grows this frame into place.
 */
export function StudyMedia({ project, fill = false, preload = false }: StudyMediaProps) {
  const { slug, title, stage, video, cover_image_url: cover } = project;
  if (!stage && !video && !cover) return null;

  let picture;
  if (video) {
    picture = <StudyVideo video={video} title={title} fill={fill} />;
  } else if (cover) {
    picture = (
      <div className={`relative overflow-hidden ${fill ? 'size-full' : 'aspect-[12/5]'}`}>
        <Image
          src={cover}
          alt={`${title} screenshot`}
          fill
          sizes="(min-width: 1440px) 1280px, 100vw"
          className="object-cover object-left-top"
          preload={preload}
        />
      </div>
    );
  } else {
    picture = (
      <div className={`p-3 sm:p-8 ${fill ? 'size-full' : 'aspect-[12/5]'}`}>
        <RetrievalDiagram />
      </div>
    );
  }

  return (
    <ViewTransition name={`study-media-${slug}`} share="morph" default="none">
      <div className={`study-media ${fill ? 'size-full' : ''}`}>{picture}</div>
    </ViewTransition>
  );
}
