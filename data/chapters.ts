import type { Quiz } from "@/components/QuizBlock";

export interface Section {
  title?: string;
  content: string;
  quizzes: Quiz[];
}

export interface Chapter {
  slug: string;
  title: string;
  icon: string;
  description: string;
  sections: Section[];
}

export const chapters: Chapter[] = [];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find(c => c.slug === slug);
}

export function registerChapter(ch: Chapter) {
  chapters.push(ch);
}
