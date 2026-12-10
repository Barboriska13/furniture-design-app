import type { Lesson, Section } from './types';
import sectionMeta from '../content/section-01-furniture-design/section.json';

// Every lesson JSON in the section folder, loaded at build time.
const files = import.meta.glob('../content/section-01-furniture-design/*/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Lesson>;

type MetaUnit = { id: string; number: number; title: string; folder?: string; lessons: string[] };

function findLesson(folder: string, name: string): Lesson {
  const key = `../content/section-01-furniture-design/${folder}/${name}.json`;
  const lesson = files[key];
  if (!lesson) throw new Error(`Missing lesson file ${key}`);
  return lesson;
}

export const section: Section = {
  id: sectionMeta.id,
  number: sectionMeta.number,
  title: sectionMeta.title,
  units: (sectionMeta.units as MetaUnit[]).map((u) => ({
    id: u.id,
    number: u.number,
    title: u.title,
    lessons: u.folder ? u.lessons.map((name) => findLesson(u.folder as string, name)) : [],
  })),
};

export const allLessons: Lesson[] = section.units.flatMap((u) => u.lessons);

export function lessonById(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}
