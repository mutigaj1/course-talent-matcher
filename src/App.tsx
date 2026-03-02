import { useMemo, useState } from 'react';
import './App.css';
import { examplePrompts, suggestionChips } from './data/courses';
import { recommendCourses } from './lib/matcher';

function App() {
  const [input, setInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  const recommendations = useMemo(() => recommendCourses(input, tags), [input, tags]);

  const addTag = (tag: string) => {
    if (!tags.includes(tag)) setTags((prev) => [...prev, tag]);
  };

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));

  const resetAll = () => {
    setInput('');
    setTags([]);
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
        <h2>Top course matches</h2>
        <div className="grid">
          {recommendations.map((rec) => (
            <article key={rec.course.name} className="card result">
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
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
