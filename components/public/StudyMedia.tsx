import Image from 'next/image';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { StudyVideo } from '@/components/public/StudyVideo';

type StudyMediaProps = {
  project: Pick<ResolvedCaseStudy, 'title' | 'video' | 'cover_image_url'>;
};

/** A project's recording, or a screenshot of it running. */
export function StudyMedia({ project }: StudyMediaProps) {
  const { title, video, cover_image_url: cover } = project;
  if (video) return <StudyVideo video={video} title={title} />;
  if (!cover) return null;
  return (
    <div className="relative aspect-[12/5] overflow-hidden rounded-lg">
      <Image
        src={cover}
        alt={`${title} screenshot`}
        fill
        sizes="100vw"
        className="object-cover object-left-top"
      />
    </div>
  );
}
