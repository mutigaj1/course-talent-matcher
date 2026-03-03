import { courses, type Course } from '../data/courses';

export const gradeScale = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'] as const;
export type KcseGrade = (typeof gradeScale)[number];

const gradePoints: Record<KcseGrade, number> = {
  A: 12,
  'A-': 11,
  'B+': 10,
  B: 9,
  'B-': 8,
  'C+': 7,
  C: 6,
  'C-': 5,
  'D+': 4,
  D: 3,
  'D-': 2,
  E: 1,
};

export type KcseProfile = {
  meanGrade: KcseGrade;
  subjectGrades: Partial<Record<'Mathematics' | 'English' | 'Kiswahili' | 'Biology' | 'Chemistry' | 'Physics' | 'Business' | 'Geography' | 'History' | 'CRE', KcseGrade>>;
  preferredLevel: 'Any' | 'Degree' | 'Diploma' | 'Certificate';
};

export type Recommendation = {
  course: Course;
  fitScore: number;
  eligibilityScore: number;
  overallScore: number;
  matchedKeywords: string[];
  explanation: string;
  eligibilityNote: string;
};

type CourseRule = {
  minMean: KcseGrade;
  criticalSubjects: Array<{ subject: keyof KcseProfile['subjectGrades']; minGrade: KcseGrade }>;
  level: 'Degree' | 'Diploma' | 'Certificate';
  alternatives: string[];
};

const rules: Record<string, CourseRule> = {
  'Medicine (MBChB)': {
    minMean: 'B+',
    criticalSubjects: [
      { subject: 'Biology', minGrade: 'B+' },
      { subject: 'Chemistry', minGrade: 'B+' },
      { subject: 'Physics', minGrade: 'B' },
      { subject: 'English', minGrade: 'B' },
    ],
    level: 'Degree',
    alternatives: ['Nursing', 'Public Health', 'Pharmacy'],
  },
  Nursing: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Biology', minGrade: 'C+' },
      { subject: 'Chemistry', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Public Health', 'Psychology'],
  },
  Pharmacy: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Chemistry', minGrade: 'B-' },
      { subject: 'Biology', minGrade: 'C+' },
      { subject: 'Mathematics', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Public Health', 'Nursing'],
  },
  'Computer Science': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Software Engineering', 'Data Science', 'Education (Science)'],
  },
  'Software Engineering': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'Physics', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Computer Science', 'Data Science'],
  },
  'Data Science': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Computer Science', 'Economics', 'Statistics (related)'],
  },
  Law: {
    minMean: 'B',
    criticalSubjects: [
      { subject: 'English', minGrade: 'B' },
      { subject: 'Kiswahili', minGrade: 'C+' },
      { subject: 'History', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['International Relations', 'Business Administration'],
  },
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

const toPoints = (grade?: KcseGrade) => (grade ? gradePoints[grade] : 0);

const defaultRuleFor = (course: Course): CourseRule => ({
  minMean: course.category === 'Health' || course.category === 'Law' ? 'C+' : 'C',
  criticalSubjects:
    course.category === 'STEM'
      ? [
          { subject: 'Mathematics', minGrade: 'C+' },
          { subject: 'English', minGrade: 'C' },
        ]
      : [{ subject: 'English', minGrade: 'C' }],
  level: 'Degree',
  alternatives: ['Diploma pathway in related field', 'Certificate pathway then upgrade'],
});

function computeEligibility(course: Course, profile?: KcseProfile): { score: number; note: string } {
  if (!profile) {
    return { score: 55, note: 'Add KCSE grades to get an accurate eligibility score.' };
  }

  const rule = rules[course.name] ?? defaultRuleFor(course);
  const meanGap = toPoints(profile.meanGrade) - toPoints(rule.minMean);
  const meanScore = Math.max(0, Math.min(100, 70 + meanGap * 12));

  const subjectScores = rule.criticalSubjects.map((req) => {
    const learner = profile.subjectGrades[req.subject];
    if (!learner) return 45;
    const gap = toPoints(learner) - toPoints(req.minGrade);
    return Math.max(0, Math.min(100, 70 + gap * 14));
  });

  const subjectAvg = subjectScores.length
    ? subjectScores.reduce((a, b) => a + b, 0) / subjectScores.length
    : 60;

  const levelBoost =
    profile.preferredLevel === 'Any' || profile.preferredLevel === rule.level
      ? 5
      : profile.preferredLevel === 'Diploma'
      ? -10
      : -5;

  const score = Math.round(Math.max(0, Math.min(100, meanScore * 0.55 + subjectAvg * 0.45 + levelBoost)));

  const missing = rule.criticalSubjects
    .filter((req) => !profile.subjectGrades[req.subject])
    .map((req) => req.subject);

  const note =
    score >= 70
      ? 'Eligible on current KCSE profile (indicative). Confirm with KUCCPS/institution requirements.'
      : `Currently below typical cut-offs. Consider alternatives: ${rule.alternatives.join(', ')}.${missing.length ? ` Add grades for: ${missing.join(', ')}.` : ''}`;

  return { score, note };
}

export function recommendCourses(freeText: string, tags: string[], profile?: KcseProfile): Recommendation[] {
  const words = Array.from(new Set([...tokenize(freeText), ...tags.map((t) => normalize(t)).filter(Boolean)]));

  const recs: Recommendation[] = courses.map((course) => {
    const courseWords = course.keywords.map(normalize);
    const matchedKeywords = courseWords.filter((k) => words.some((w) => k.includes(w) || w.includes(k)));

    const rawFit = matchedKeywords.length / Math.max(courseWords.length, 1);
    const fitScore = Math.round(Math.min(100, Math.max(20, rawFit * 100)));

    const { score: eligibilityScore, note: eligibilityNote } = computeEligibility(course, profile);
    const overallScore = Math.round(fitScore * 0.6 + eligibilityScore * 0.4);

    const topMatch = matchedKeywords.slice(0, 3);
    const explanation = topMatch.length
      ? `Match factors: ${topMatch.join(', ')}.`
      : `Potential fit based on broad interests in ${course.category.toLowerCase()}.`;

    return { course, fitScore, eligibilityScore, overallScore, matchedKeywords, explanation, eligibilityNote };
  });

  return recs.sort((a, b) => b.overallScore - a.overallScore).slice(0, 8);
}
