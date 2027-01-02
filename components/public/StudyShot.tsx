import { ViewTransition } from 'react';
import Image from 'next/image';
import type { ResolvedCaseStudy } from '@/lib/content/profile';

/**
 * The picture under a case study header, shown whole. Its size is known in advance so the page does
 * not jump, and it opens full size, which matters for small text on a phone.
 */
export function StudyShot({
  slug,
  cover,
}: {
  slug: string;
  cover: NonNullable<ResolvedCaseStudy['cover']>;
}) {
  const { src, width, height, alt, caption } = cover;
  // A 4:3 diagram across the full page would be taller than the screen.
  const maxWidth = width / height < 1.4 ? 900 : 1200;

  return (
    <figure className="card">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto block"
        style={{ maxWidth }}
      >
        <ViewTransition name={`study-shot-${slug}`} share="morph" default="none">
          <Image
            src={src}
            width={width}
            height={height}
            alt={alt}
            sizes={`(min-width: ${maxWidth}px) ${maxWidth}px, 100vw`}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded-lg"
          />
        </ViewTransition>
      </a>
      <figcaption className="type-label mt-4 text-center text-pretty">{caption}</figcaption>
    </figure>
  );
}
