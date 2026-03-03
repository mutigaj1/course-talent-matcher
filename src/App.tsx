import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { courses, examplePrompts, suggestionChips } from './data/courses';
import { getKenyanUniversities, type UniversityOption } from './data/universities';
import { gradeScale, recommendCourses, type KcseProfile } from './lib/matcher';

const subjectOptions: Array<keyof KcseProfile['subjectGrades']> = [
  'Mathematics',
  'English',
  'Kiswahili',
  'Biology',
  'Chemistry',
  'Physics',
  'Business',
  'Geography',
  'History',
  'CRE',
];

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const kenyaSourceLinks = [
  { name: 'KUCCPS', url: 'https://www.kuccps.net' },
  { name: 'HELB', url: 'https://www.helb.co.ke' },
  { name: 'CUE', url: 'https://www.cue.or.ke' },
  { name: 'TVETA', url: 'https://www.tveta.go.ke' },
];

type OverridesFile = {
  notes?: string;
  entries?: Array<{
    course: string;
    university: string;
    annualFeeKES?: string;
    intakeDeadlines?: string;
    notes?: string;
    sourceLinks?: Array<{ name: string; url: string }>;
    verified?: 'official' | 'needs-confirmation';
  }>;
};

function App() {
  const path = window.location.pathname;
  const isCourseRoute = path.startsWith('/course/');
  const routeSlug = isCourseRoute ? decodeURIComponent(path.replace('/course/', '')).trim() : null;

  const [input, setInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [institutionTypeFilter, setInstitutionTypeFilter] = useState<'All' | UniversityOption['type']>('All');
  const [countyFilter, setCountyFilter] = useState('All');
  const [meanGrade, setMeanGrade] = useState<KcseProfile['meanGrade']>('C+');
  const [preferredLevel, setPreferredLevel] = useState<KcseProfile['preferredLevel']>('Any');
  const [subjectGrades, setSubjectGrades] = useState<KcseProfile['subjectGrades']>({
    Mathematics: 'C+',
    English: 'C+',
    Biology: 'C+',
    Chemistry: 'C+',
    Physics: 'C',
  });
  const [showFullKcse, setShowFullKcse] = useState(false);
  const [simpleMode, setSimpleMode] = useState(false);
  const [compareCourses, setCompareCourses] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<OverridesFile | null>(null);

  const kcseProfile = useMemo<KcseProfile>(() => ({ meanGrade, preferredLevel, subjectGrades }), [meanGrade, preferredLevel, subjectGrades]);
  const recommendations = useMemo(() => recommendCourses(input, tags, kcseProfile), [input, tags, kcseProfile]);

  const detailCourse = routeSlug ? courses.find((c) => slugify(c.name) === routeSlug) ?? null : null;
  const detailRecommendation = detailCourse
    ? recommendCourses(input || detailCourse.keywords.join(' '), tags, kcseProfile).find((r) => r.course.name === detailCourse.name) ?? null
    : null;

  useEffect(() => {
    fetch('/admissions-overrides.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setOverrides(data))
      .catch(() => setOverrides(null));
  }, []);

  const universityOptionsBase = detailCourse ? getKenyanUniversities(detailCourse) : [];
  const universityOptions = universityOptionsBase.map((school) => {
    const ov = overrides?.entries?.find((e) => e.course === detailCourse?.name && e.university === school.university);
    return ov
      ? {
          ...school,
          annualFeeKES: ov.annualFeeKES ?? school.annualFeeKES,
          intakeDeadlines: ov.intakeDeadlines ?? school.intakeDeadlines,
          notes: ov.notes ?? school.notes,
        }
      : school;
  });
  const availableCounties = Array.from(new Set(universityOptions.map((u) => u.county)));
  const filteredUniversities = universityOptions.filter((u) => {
    const typeOk = institutionTypeFilter === 'All' || u.type === institutionTypeFilter;
    const countyOk = countyFilter === 'All' || u.county === countyFilter;
    return typeOk && countyOk;
  });

  const addTag = (tag: string) => {
    if (!tags.includes(tag)) setTags((prev) => [...prev, tag]);
  };

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));

  const resetAll = () => {
    setInput('');
    setTags([]);
    setInstitutionTypeFilter('All');
    setCountyFilter('All');
    setMeanGrade('C+');
    setPreferredLevel('Any');
    setSubjectGrades({ Mathematics: 'C+', English: 'C+', Biology: 'C+', Chemistry: 'C+', Physics: 'C' });
    setCompareCourses([]);
  };

  const toggleCompare = (courseName: string) => {
    setCompareCourses((prev) => {
      if (prev.includes(courseName)) return prev.filter((c) => c !== courseName);
      if (prev.length >= 3) return prev;
      return [...prev, courseName];
    });
  };

  const compareRecommendations = recommendations.filter((r) => compareCourses.includes(r.course.name));

  if (detailCourse) {
    return (
      <main className="page">
        <section className="card">
          <a href="/" className="link-btn">← Back to matches</a>
          <h1>{detailCourse.name}</h1>
          <p className="category">{detailCourse.category}</p>
          <p>{detailCourse.description}</p>
          {detailRecommendation && (
            <>
              <p className="score-line"><strong>Fit:</strong> {detailRecommendation.fitScore}% · <strong>Eligibility:</strong> {detailRecommendation.eligibilityScore}% · <strong>Overall:</strong> {detailRecommendation.overallScore}%</p>
              <p className="eligibility-note">{detailRecommendation.eligibilityNote}</p>
              <p className="next-step">{detailRecommendation.nextStep}</p>
              <p><strong>Alternatives:</strong> {detailRecommendation.alternatives.join(', ')}</p>
              <p className="source-note">Source: {detailRecommendation.dataSource}</p>
              <p className="source-note">Confidence: <strong>{detailRecommendation.confidence}</strong></p>
            </>
          )}
          <p><strong>Related careers:</strong> {detailCourse.careers.join(', ')}</p>
        </section>

        <section className="card">
          <h2>Where to study in Kenya</h2>
          <div className="filters">
            <label>
              Institution Type
              <select value={institutionTypeFilter} onChange={(e) => setInstitutionTypeFilter(e.target.value as 'All' | UniversityOption['type'])}>
                <option value="All">All</option>
                <option value="Public">Public</option>
                <option value="Private">Private</option>
                <option value="TVET">TVET</option>
              </select>
            </label>

            <label>
              County / Location
              <select value={countyFilter} onChange={(e) => setCountyFilter(e.target.value)}>
                <option value="All">All counties</option>
                {availableCounties.map((county) => (
                  <option key={county} value={county}>{county}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="schools-grid">
            {filteredUniversities.map((school) => {
              const ov = overrides?.entries?.find((e) => e.course === detailCourse.name && e.university === school.university);
              return (
                <article key={`${detailCourse.name}-${school.university}`} className="school-item">
                  <h3>{school.university}</h3>
                  <p><strong>Type:</strong> {school.type}</p>
                  <p><strong>County:</strong> {school.county}</p>
                  <p><strong>Campus/Location:</strong> {school.location}</p>
                  <p><strong>Estimated annual fees:</strong> {school.annualFeeKES}</p>
                  <p><strong>Intake deadlines:</strong> {school.intakeDeadlines}</p>
                  <p>{school.notes}</p>
                  {ov?.verified && <p className="source-note">Verification: <strong>{ov.verified}</strong></p>}
                  {ov?.sourceLinks?.length ? (
                    <div className="chips">
                      {ov.sourceLinks.map((s) => (
                        <a key={`${school.university}-${s.url}`} href={s.url} target="_blank" rel="noreferrer" className="link-btn">{s.name}</a>
                      ))}
                    </div>
                  ) : null}
                  <a href={school.website} target="_blank" rel="noreferrer" className="link-btn">Visit school website</a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2>Funding + official sources</h2>
          <p className="hint">Always confirm latest requirements and deadlines directly on official sites.</p>
          <ul>
            {(detailRecommendation?.fundingTips ?? [
              'Check course placement and cut-off details on KUCCPS.',
              'Explore loan/financing options on HELB.',
              'Verify accreditation on CUE/TVETA.',
            ]).map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <div className="chips">
            {(detailRecommendation?.sourceLinks ?? kenyaSourceLinks).map((source) => (
              <a key={source.name} className="link-btn" href={source.url} target="_blank" rel="noreferrer">{source.name}</a>
            ))}
          </div>
          <p className="source-note">Last updated: {detailRecommendation?.lastVerified ?? '2026-03-03'} (EAT)</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="hero card">
        <p className="eyebrow">Kenya Course Matcher</p>
        <h1>{simpleMode ? 'Find courses that fit you and your KCSE grades.' : 'Match your talents + KCSE profile to the right courses.'}</h1>
        <p className="subtitle">{simpleMode ? 'For Kenyan students: shows best-fit courses and where to study.' : 'Built for Kenyan students: fit score + eligibility score + institution options.'}</p>
      </section>

      <section className="card controls" aria-label="Input preferences">
        <label htmlFor="skills">Your talents / interests / skills</label>
        <textarea
          id="skills"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: I enjoy coding, math, and solving real problems with technology."
          rows={4}
        />

        <div className="row between">
          <h3>Quick tags</h3>
          <div className="row">
            <button type="button" className="secondary" onClick={() => setSimpleMode((v) => !v)}>
              {simpleMode ? 'Detailed language' : 'Simple language'}
            </button>
            <button type="button" className="secondary" onClick={resetAll}>Reset</button>
          </div>
        </div>
        <div className="chips">
          {suggestionChips.map((chip) => (
            <button key={chip} type="button" className="chip" onClick={() => addTag(chip)}>+ {chip}</button>
          ))}
        </div>

        {tags.length > 0 && (
          <>
            <h3>Selected tags</h3>
            <div className="chips">
              {tags.map((tag) => (
                <button key={tag} className="chip active" onClick={() => removeTag(tag)}>{tag} ×</button>
              ))}
            </div>
          </>
        )}

        <h3>KCSE profile (for eligibility scoring)</h3>
        <div className="filters">
          <label>
            Mean grade
            <select value={meanGrade} onChange={(e) => setMeanGrade(e.target.value as KcseProfile['meanGrade'])}>
              {gradeScale.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </label>

          <label>
            Preferred entry level
            <select value={preferredLevel} onChange={(e) => setPreferredLevel(e.target.value as KcseProfile['preferredLevel'])}>
              <option value="Any">Any</option>
              <option value="Degree">Degree</option>
              <option value="Diploma">Diploma</option>
              <option value="Certificate">Certificate</option>
            </select>
          </label>
        </div>

        <div className="row between compact-row">
          <p className="hint">Add only key subjects, or open full KCSE subjects.</p>
          <button type="button" className="secondary" onClick={() => setShowFullKcse((v) => !v)}>
            {showFullKcse ? 'Hide full subjects' : 'Show full subjects'}
          </button>
        </div>

        <div className="subject-grid">
          {(showFullKcse
            ? subjectOptions
            : (['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics'] as Array<keyof KcseProfile['subjectGrades']>)
          ).map((subject) => (
            <label key={subject}>
              {subject}
              <select
                value={subjectGrades[subject] ?? ''}
                onChange={(e) => setSubjectGrades((prev) => ({ ...prev, [subject]: (e.target.value || undefined) as KcseProfile['meanGrade'] | undefined }))}
              >
                <option value="">Not provided</option>
                {gradeScale.map((g) => (
                  <option key={`${subject}-${g}`} value={g}>{g}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <h3>Need ideas? Try an example</h3>
        <div className="examples">
          {examplePrompts.map((p) => (
            <button key={p} className="example" onClick={() => setInput(p)}>{p}</button>
          ))}
        </div>
      </section>

      <section className="results" aria-live="polite">
        <div className="row between">
          <h2>Top course matches</h2>
          <p className="hint">Open a dedicated course page for full details.</p>
        </div>

        {compareRecommendations.length >= 2 && (
          <section className="card compare-card">
            <div className="row between">
              <h3>Compare selected courses</h3>
              <button type="button" className="secondary" onClick={() => setCompareCourses([])}>Clear compare</button>
            </div>
            <div className="compare-grid">
              {compareRecommendations.map((rec) => (
                <article key={`compare-${rec.course.name}`} className="school-item">
                  <h4>{rec.course.name}</h4>
                  <p><strong>Overall:</strong> {rec.overallScore}%</p>
                  <p><strong>Eligibility:</strong> {rec.eligibilityScore}%</p>
                  <p><strong>Careers:</strong> {rec.course.careers.slice(0, 3).join(', ')}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="grid">
          {recommendations.map((rec) => (
            <article key={rec.course.name} className="card result">
              <div className="row between">
                <h3>{rec.course.name}</h3>
                <span className="badge">{rec.overallScore}% overall</span>
              </div>
              <p className="category">{rec.course.category}</p>
              <p>{rec.course.description}</p>
              <p className="score-line"><strong>Fit:</strong> {rec.fitScore}% · <strong>Eligibility:</strong> {rec.eligibilityScore}%</p>
              <p className="source-note">Confidence: <strong>{rec.confidence}</strong></p>
              <div className="row">
                <button type="button" className="secondary" onClick={() => toggleCompare(rec.course.name)}>
                  {compareCourses.includes(rec.course.name) ? 'Remove from compare' : 'Add to compare'}
                </button>
                <a className="link-btn" href={`/course/${slugify(rec.course.name)}`}>View full course page</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
