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
  alternatives: string[];
  nextStep: string;
  dataSource: string;
  fundingTips: string[];
  sourceLinks: Array<{ name: string; url: string }>;
  lastVerified: string;
  confidence: 'High' | 'Medium';
};

type CourseRule = {
  minMean: KcseGrade;
  criticalSubjects: Array<{ subject: keyof KcseProfile['subjectGrades']; minGrade: KcseGrade }>;
  level: 'Degree' | 'Diploma' | 'Certificate';
  alternatives: string[];
};

const rules: Record<string, CourseRule> = {
  'Medicine (MBChB)': {
    minMean: 'B',
    criticalSubjects: [
      { subject: 'Biology', minGrade: 'B' },
      { subject: 'Chemistry', minGrade: 'B' },
      { subject: 'Physics', minGrade: 'B' },
      { subject: 'English', minGrade: 'B' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in Clinical Medicine', 'Nursing', 'Pharmacy'],
  },
  Nursing: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Biology', minGrade: 'C+' },
      { subject: 'Chemistry', minGrade: 'C+' },
      { subject: 'Physics', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in KRCHN', 'Public Health', 'Psychology'],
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
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'B' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in Law', 'International Relations', 'Business Administration'],
  },
  'Civil Engineering': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'Physics', minGrade: 'C+' },
      { subject: 'Chemistry', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Architecture', 'Diploma in Civil Engineering'],
  },
  'Electrical Engineering': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'Physics', minGrade: 'B-' },
      { subject: 'Chemistry', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in Electrical Engineering', 'Computer Science'],
  },
  Architecture: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Graphic Design', 'Diploma in Architecture'],
  },
  Accounting: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Finance', 'Business Administration'],
  },
  Finance: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
      { subject: 'Business', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Accounting', 'Economics'],
  },
  Economics: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Finance', 'Business Administration'],
  },
  'Education (Science)': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'C+' },
      { subject: 'Biology', minGrade: 'C+' },
      { subject: 'Physics', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Education (Arts)', 'Diploma in Education'],
  },
  'Education (Arts)': {
    minMean: 'C+',
    criticalSubjects: [{ subject: 'English', minGrade: 'C+' }],
    level: 'Degree',
    alternatives: ['Diploma in Education', 'Psychology'],
  },
  Cybersecurity: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Mathematics', minGrade: 'B-' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Computer Science', 'Diploma in ICT'],
  },
  'Business Administration': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'C+' },
      { subject: 'Mathematics', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in Business Management', 'Accounting'],
  },
  Marketing: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'C+' },
      { subject: 'Business', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Business Administration', 'Diploma in Marketing'],
  },
  'International Relations': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'C+' },
      { subject: 'History', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Law', 'Public Administration'],
  },
  'Public Health': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'Biology', minGrade: 'C+' },
      { subject: 'Chemistry', minGrade: 'C+' },
      { subject: 'Physics', minGrade: 'C+' },
      { subject: 'English', minGrade: 'C+' },
    ],
    level: 'Degree',
    alternatives: ['Diploma in Public Health', 'Nursing', 'Diploma in Community Health'],
  },
  Psychology: {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'C+' },
      { subject: 'Biology', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Education (Arts)', 'Social Work'],
  },
  'Journalism & Media Studies': {
    minMean: 'C+',
    criticalSubjects: [
      { subject: 'English', minGrade: 'C+' },
      { subject: 'Kiswahili', minGrade: 'C' },
    ],
    level: 'Degree',
    alternatives: ['Film & Animation', 'Diploma in Journalism'],
  },
  'Graphic Design': {
    minMean: 'C',
    criticalSubjects: [{ subject: 'English', minGrade: 'C' }],
    level: 'Diploma',
    alternatives: ['Film & Animation', 'Architecture'],
  },
  'Film & Animation': {
    minMean: 'C',
    criticalSubjects: [{ subject: 'English', minGrade: 'C' }],
    level: 'Diploma',
    alternatives: ['Graphic Design', 'Journalism & Media Studies'],
  },
};

const officialSources = [
  { name: 'KUCCPS', url: 'https://www.kuccps.net' },
  { name: 'HELB', url: 'https://www.helb.co.ke' },
  { name: 'CUE', url: 'https://www.cue.or.ke' },
  { name: 'TVETA', url: 'https://www.tveta.go.ke' },
];

const fundingTipsByCategory: Record<Course['category'], string[]> = {
  STEM: ['Check HELB loan + bursaries from county governments.', 'Compare public vs private tuition before selecting.'],
  Business: ['Prioritize institutions with internship links.', 'Check HELB + school-specific partial scholarships.'],
  Arts: ['Look for portfolio-based scholarships and media foundations.', 'Choose institutions with practical studios/labs.'],
  Health: ['Confirm clinical placement requirements early.', 'Budget for attachment and clinical materials in addition to tuition.'],
  Law: ['Check tuition and Law School progression costs.', 'Prioritize institutions with strong moot/clinical programs.'],
  Education: ['Check TSC-aligned training pathways and school practice costs.', 'Public universities may reduce total training cost.'],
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

function computeEligibility(course: Course, profile?: KcseProfile): { score: number; note: string; alternatives: string[]; level: CourseRule['level'] } {
  const rule = rules[course.name] ?? defaultRuleFor(course);
  if (!profile) {
    return {
      score: 55,
      note: 'Add KCSE grades to get an accurate eligibility score.',
      alternatives: rule.alternatives,
      level: rule.level,
    };
  }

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

  return { score, note, alternatives: rule.alternatives, level: rule.level };
}

export function recommendCourses(freeText: string, tags: string[], profile?: KcseProfile): Recommendation[] {
  const words = Array.from(new Set([...tokenize(freeText), ...tags.map((t) => normalize(t)).filter(Boolean)]));

  const recs: Recommendation[] = courses.map((course) => {
    const courseWords = course.keywords.map(normalize);
    const matchedKeywords = courseWords.filter((k) => words.some((w) => k.includes(w) || w.includes(k)));

    const rawFit = matchedKeywords.length / Math.max(courseWords.length, 1);
    const fitScore = Math.round(Math.min(100, Math.max(20, rawFit * 100)));

    const { score: eligibilityScore, note: eligibilityNote, alternatives, level } = computeEligibility(course, profile);
    const hasSpecificRule = Boolean(rules[course.name]);
    const overallScore = Math.round(fitScore * 0.6 + eligibilityScore * 0.4);
    const nextStep =
      eligibilityScore >= 70
        ? `Next step: check current ${level.toLowerCase()} intake and KUCCPS/direct application windows.`
        : `Next step: start with ${alternatives[0] ?? 'a related diploma/certificate pathway'} and then upgrade.`;

    const topMatch = matchedKeywords.slice(0, 3);
    const explanation = topMatch.length
      ? `Match factors: ${topMatch.join(', ')}.`
      : `Potential fit based on broad interests in ${course.category.toLowerCase()}.`;

    return {
      course,
      fitScore,
      eligibilityScore,
      overallScore,
      matchedKeywords,
      explanation,
      eligibilityNote,
      alternatives,
      nextStep,
      dataSource: 'Indicative logic aligned to KUCCPS/CUE/TVETA patterns; always verify current institutional requirements.',
      fundingTips: fundingTipsByCategory[course.category],
      sourceLinks: officialSources,
      lastVerified: '2026-03-03',
      confidence: hasSpecificRule ? 'High' : 'Medium',
    };
  });

  return recs.sort((a, b) => b.overallScore - a.overallScore).slice(0, 8);
}
