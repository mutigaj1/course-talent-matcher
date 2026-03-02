import { courses, type Course } from '../data/courses';

export type Recommendation = {
  course: Course;
  score: number;
  matchedKeywords: string[];
  explanation: string;
};

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function tokenize(input: string): string[] {
  const n = normalize(input);
  if (!n) return [];
  return Array.from(new Set(n.split(' ').filter((w) => w.length > 1)));
}

export function recommendCourses(freeText: string, tags: string[]): Recommendation[] {
  const words = Array.from(new Set([...tokenize(freeText), ...tags.map((t) => normalize(t)).filter(Boolean)]));

  const recs: Recommendation[] = courses.map((course) => {
    const courseWords = course.keywords.map(normalize);
    const matchedKeywords = courseWords.filter((k) => words.some((w) => k.includes(w) || w.includes(k)));

    const rawScore = matchedKeywords.length / Math.max(courseWords.length, 1);
    const score = Math.round(Math.min(100, Math.max(20, rawScore * 100)));

    const topMatch = matchedKeywords.slice(0, 3);
    const explanation = topMatch.length
      ? `Strong match because of: ${topMatch.join(', ')}.`
      : `Potential fit based on broad interests in ${course.category.toLowerCase()}.`;

    return { course, score, matchedKeywords, explanation };
  });

  return recs
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
