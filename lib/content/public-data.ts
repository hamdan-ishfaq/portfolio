import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import type { DevlogEntry, GlobalSettings, Project, ProjectComment } from '@/types';

/**
 * What a visitor's page needs from the database, read once and shared for five minutes.
 *
 * The pages read the language cookie, so they render on every request; without this each visit
 * waited on several queries in a row. The client here is anonymous and carries no cookies, so
 * only rows the public may see can enter the cache. Admin edits clear it via `revalidatePath`.
 * A failed read throws inside the cache, so an outage is never stored; callers get the fallback.
 */
const REVALIDATE = 300;

const anon = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

async function orElse<T>(read: Promise<T>, fallback: T): Promise<T> {
  try {
    return await read;
  } catch (error) {
    console.error('[public-data]', error);
    return fallback;
  }
}

const readSettings = unstable_cache(
  async () => {
    const { data, error } = await anon().from('settings').select('*').limit(1).maybeSingle();
    if (error) throw new Error(error.message);
    return data as GlobalSettings | null;
  },
  ['public-settings'],
  { revalidate: REVALIDATE }
);

export type PublicProject = {
  project: Project;
  devlogs: DevlogEntry[];
  comments: ProjectComment[];
};

const readProject = unstable_cache(
  async (slug: string): Promise<PublicProject | null> => {
    const db = anon();
    const { data: project, error } = await db
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!project) return null;

    const [devlogs, comments] = await Promise.all([
      db
        .from('devlog_entries')
        .select('*')
        .eq('project_id', project.id)
        .eq('published', true)
        .order('entry_date', { ascending: false }),
      db
        .from('project_comments')
        .select('*')
        .eq('project_id', project.id)
        .eq('status', 'approved')
        .order('created_at', { ascending: true }),
    ]);
    return {
      project: project as Project,
      devlogs: (devlogs.data as DevlogEntry[]) ?? [],
      comments: (comments.data as ProjectComment[]) ?? [],
    };
  },
  ['public-project'],
  { revalidate: REVALIDATE }
);

export const getPublicSettings = () => orElse(readSettings(), null);
export const getPublicProject = (slug: string) => orElse(readProject(slug), null);
