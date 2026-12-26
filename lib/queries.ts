import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
import DevInfo from '@/models/DevInfo';
import Experience from '@/models/Experience';
import Project from '@/models/Project';
import Skill from '@/models/Skill';
import { experiences as fallbackExperiences, projects as fallbackProjects } from '@/utils/constants';
import { FrontEnd, BackEnd, Tools } from '@/utils/skillIcons';
import type {
  BlogSummary,
  DevInfoItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from '@/lib/types';

/** Runs a read and returns plain JSON, or `fallback` when the database is unavailable. */
async function read<T>(query: () => PromiseLike<unknown>, fallback: T): Promise<T> {
  try {
    await connectDB();
    return JSON.parse(JSON.stringify(await query())) as T;
  } catch {
    return fallback;
  }
}

export async function getProjects(): Promise<ProjectItem[]> {
  type Doc = {
    _id: string;
    title: string;
    description: string;
    image?: string;
    tech: string[];
    liveUrl?: string;
    clientUrl?: string;
    serverUrl?: string;
    featured?: boolean;
  };
  const docs = await read<Doc[]>(
    () => Project.find({}).sort({ featured: -1, order: 1, createdAt: -1 }).lean(),
    [],
  );

  if (!docs.length) {
    return fallbackProjects.map((p) => ({
      id: String(p.id),
      title: p.title,
      description: p.description,
      image: p.image,
      tech: p.tech,
      featured: p.featured,
      liveUrl: p.links.live,
      clientUrl: p.links.client,
      serverUrl: p.links.server,
    }));
  }

  return docs.map(({ _id, image, featured, ...rest }) => ({
    ...rest,
    id: _id,
    image: image || '/zbotdashboard.png',
    featured: Boolean(featured),
  }));
}

export async function getSkillGroups(): Promise<SkillGroup[]> {
  type Doc = { name: string; category: string };
  let skills = await read<Doc[]>(
    () => Skill.find({}).sort({ order: 1, createdAt: -1 }).select('name category').lean(),
    [],
  );

  if (!skills.length) {
    skills = [
      ...FrontEnd.map((s) => ({ name: s.title, category: 'Frontend' })),
      ...BackEnd.map((s) => ({ name: s.title, category: 'Backend' })),
      ...Tools.map((s) => ({ name: s.title, category: 'Tools' })),
    ];
  }

  return [
    ['Frontend', 'Frontend'],
    ['Backend', 'Backend'],
    ['Tools', 'Tools & DevOps'],
  ].map(([category, title]) => ({
    title,
    skills: skills.filter((s) => s.category === category).map((s) => s.name),
  }));
}

export async function getExperiences(): Promise<ExperienceItem[]> {
  const docs = await read<(ExperienceItem & { _id: string })[]>(
    () => Experience.find({}).sort({ order: 1, createdAt: -1 }).lean(),
    [],
  );
  return docs.length
    ? docs.map((d) => ({ ...d, id: d._id }))
    : fallbackExperiences.map((e) => ({ ...e, id: String(e.id) }));
}

const fallbackDevInfo: DevInfoItem[] = [
  ['name', 'Shakib', 'string'],
  ['stack', "Mostly MERN, but doesn't matter", 'string'],
  ['available', 'true', 'raw'],
  ['coffee', 'Infinity', 'raw'],
  ['Games', 'PUBG', 'raw'],
  ['Sports', "Any, just let's go", 'raw'],
].map(([key, value, valueType]) => ({
  _id: key,
  key,
  value,
  valueType: valueType as DevInfoItem['valueType'],
}));

export async function getDevInfo(): Promise<DevInfoItem[]> {
  const docs = await read<DevInfoItem[]>(
    () =>
      DevInfo.find({ visible: true })
        .sort({ order: 1, createdAt: 1 })
        .select('key value valueType')
        .lean(),
    [],
  );
  return docs.length ? docs : fallbackDevInfo;
}

export function getPublishedBlogs({ tag, limit = 0 }: { tag?: string; limit?: number } = {}) {
  return read<BlogSummary[]>(
    () =>
      Blog.find({ published: true, ...(tag && { tags: { $in: [tag] } }) })
        .sort({ createdAt: -1 })
        .limit(limit)
        .select('title slug excerpt tags coverImage createdAt')
        .lean(),
    [],
  );
}
