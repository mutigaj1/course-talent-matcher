import { useMemo, useState } from 'react';
import './App.css';
import { examplePrompts, suggestionChips } from './data/courses';
import { getKenyanUniversities, type UniversityOption } from './data/universities';
import { recommendCourses } from './lib/matcher';

function App() {
  const [input, setInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [selectedCourseName, setSelectedCourseName] = useState<string | null>(null);
  const [institutionTypeFilter, setInstitutionTypeFilter] = useState<'All' | UniversityOption['type']>('All');
  const [countyFilter, setCountyFilter] = useState('All');

  const recommendations = useMemo(() => recommendCourses(input, tags), [input, tags]);
  const selectedRecommendation = selectedCourseName
    ? recommendations.find((r) => r.course.name === selectedCourseName) ?? null
    : null;
  const universityOptions = selectedRecommendation ? getKenyanUniversities(selectedRecommendation.course) : [];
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
    setSelectedCourseName(null);
    setInstitutionTypeFilter('All');
    setCountyFilter('All');
  };

  return (
    <main className="page">
      <section className="hero card">
        <p className="eyebrow">University Course Finder</p>
        <h1>Type your talents, interests, or skills — get your best-fit courses.</h1>
        <p className="subtitle">
          This tool suggests degree options and career paths based on what you enjoy and what you are good at.
        </p>
      </section>

      <section className="card controls" aria-label="Input preferences">
        <label htmlFor="skills">Your talents / interests / skills</label>
        <textarea
          id="skills"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: I love coding, solving problems, and building things with technology."
          rows={4}
        />

        <div className="row between">
          <h3>Quick tags</h3>
          <button type="button" className="secondary" onClick={resetAll}>
            Reset
          </button>
        </div>
        <div className="chips">
          {suggestionChips.map((chip) => (
            <button key={chip} type="button" className="chip" onClick={() => addTag(chip)}>
              + {chip}
            </button>
          ))}
        </div>

        {tags.length > 0 && (
          <>
            <h3>Selected tags</h3>
            <div className="chips">
              {tags.map((tag) => (
                <button key={tag} className="chip active" onClick={() => removeTag(tag)}>
                  {tag} ×
                </button>
              ))}
            </div>
          </>
        )}

        <h3>Need ideas? Try an example</h3>
        <div className="examples">
          {examplePrompts.map((p) => (
            <button key={p} className="example" onClick={() => setInput(p)}>
              {p}
            </button>
          ))}
        </div>
      </section>

      <section className="results" aria-live="polite">
        <div className="row between">
          <h2>Top course matches</h2>
          <p className="hint">Tap a course card to view schools, fees, and deadlines inline.</p>
        </div>

        {selectedRecommendation && (
          <div className="modal-overlay" onClick={() => setSelectedCourseName(null)} role="presentation">
            <div className="modal-card" role="dialog" aria-modal="true" aria-label={`Schools for ${selectedRecommendation.course.name}`} onClick={(e) => e.stopPropagation()}>
              <div className="row between">
                <h2>Where to study in Kenya: {selectedRecommendation.course.name}</h2>
                <button type="button" className="secondary" onClick={() => setSelectedCourseName(null)}>
                  Close
                </button>
              </div>
              <p className="subtitle">Estimated annual tuition ranges are indicative and can change by intake, sponsorship, and campus.</p>

              <div className="filters">
                <label>
                  Institution Type
                  <select value={institutionTypeFilter} onChange={(e) => setInstitutionTypeFilter(e.target.value as 'All' | UniversityOption['type'])}>
                    <option value="All">All</option>
                    <option value="Public">Public</option>
                    <option value="Private">Private</option>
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
                {filteredUniversities.map((school) => (
                  <article key={`${selectedRecommendation.course.name}-${school.university}`} className="school-item">
                    <h3>{school.university}</h3>
                    <p><strong>Type:</strong> {school.type}</p>
                    <p><strong>County:</strong> {school.county}</p>
                    <p><strong>Campus/Location:</strong> {school.location}</p>
                    <p><strong>Estimated annual fees:</strong> {school.annualFeeKES}</p>
                    <p><strong>Intake deadlines:</strong> {school.intakeDeadlines}</p>
                    <p>{school.notes}</p>
                    <a href={school.website} target="_blank" rel="noreferrer" className="link-btn">
                      Visit school website
                    </a>
                  </article>
                ))}
                {filteredUniversities.length === 0 && (
                  <p>No schools match the selected filters. Try changing type/county.</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid">
          {recommendations.map((rec) => {
            const isActive = selectedRecommendation?.course.name === rec.course.name;
            return (
              <article
                key={rec.course.name}
                className={`card result ${isActive ? 'active-result' : ''}`}
                onClick={() => setSelectedCourseName(rec.course.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCourseName(rec.course.name);
                  }
                }}
              >
                <div className="row between">
                  <h3>{rec.course.name}</h3>
                  <span className="badge">{rec.score}% fit</span>
                </div>
                <p className="category">{rec.course.category}</p>
                <p>{rec.course.description}</p>
                <p className="explain">{rec.explanation}</p>
                <p>
                  <strong>Related careers:</strong> {rec.course.careers.join(', ')}
                </p>
                <span className="select-hint">{isActive ? 'Currently selected' : 'Click to open schools pop-up'}</span>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;
