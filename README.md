# Course Talent Matcher

A responsive web app that helps students discover suitable university courses by typing their talents, interests, and skills.

## Features

- Vite + React + TypeScript frontend
- Free-text input + quick tag chips
- Matching engine for **20+ courses** across:
  - STEM
  - Business
  - Arts
  - Health
  - Law
  - Education
- Top recommendations with:
  - Fit score
  - Match explanation
  - Related careers
- Example prompts + reset flow
- Mobile-friendly and accessible layout

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/data/courses.ts` – course catalog + prompts/chips
- `src/lib/matcher.ts` – keyword matching logic
- `src/App.tsx` – UI and interaction
- `src/App.css` – responsive styling
