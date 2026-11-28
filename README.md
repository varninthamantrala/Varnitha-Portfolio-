# Portfolio: Varnitha Mantrala

Dark terminal-style portfolio. React 18, TypeScript, Vite, Tailwind CSS.

    npm install
    npm run dev      # local
    npm run build    # static site in dist/ (relative paths, host anywhere)

All content lives in `src/data.ts`. Fill in:
- `github`, `linkedin`, and each project's `demo` / `repo` (empty values show a disabled "soon" button)
- the HCLTech and education dates in `timeline`
- replace `public/resume.docx` with your final resume

Deploy free: push `dist/` to GitHub Pages, or drag it into Netlify/Vercel.

## Cursor effects (`src/fx.tsx`)
Interactive dot grid, page spotlight, cursor ring, tilting cards with moving glare and glowing borders, magnetic buttons, and a headline whose letters lift as the cursor passes. All effects switch off on touch devices and when the OS asks for reduced motion.
