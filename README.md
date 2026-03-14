# MarksMate

MarksMate is a Vite + React site that provides academic calculators, planners, converters, and study tools for students.

## Development

Prerequisite: Node.js 20+.

1. Install dependencies with `npm install`.
2. Start the dev server with `npm run dev`.
3. Build the production bundle with `npm run build`.
4. Run a type check with `npm run lint`.

## Deployment Notes

- Update verification tags in `index.html` only after you have real Google/Bing values.
- Replace `public/ads.txt` with your actual ad network entries before enabling ads.
- Review the canonical base URL in `src/App.tsx` if you deploy to a different domain.
