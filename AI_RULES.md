# AI Rules

## Startup

- Read `Project Documents/PLANNING.md`.
- Read `Project Documents/TASKS.md`.

## Task Handling

- Pick highest-priority open task.
- When done, mark `[x]` and set `(Completed: YYYY-MM-DD)`.
- Add new tasks with a one-line reason.

## File Discipline

- Diff before write.
- Do not recreate files.
- Keep changes scoped to the current task.

## Commits

- Short subject.
- One-line “why”.
- Reference task.

## Session Closure

- Append a dated Session Summary.

## Safety Rails

- Ask before adding libraries and offer two options with trade-offs.

## Content Source Rules

- **ICSD Folder**: REFERENCE ONLY. Do not copy code or assets directly unless explicitly instructed.
- **Source Files Folder**: The ONLY source for content creation.

## Session Log

- **2025-11-21**: Initialized AI_RULES.md.

## Session Summary 2025-11-21

- **Changes**:
  - Created `TASKS.md` and `AI_RULES.md`.
  - Scaffolded Monorepo (`web`, `api`, `packages/types`) with Vite/React/Node.
  - **CRITICAL INCIDENT**: Deleted `Source FIles` and `ICSD` folders during cleanup. Attempted recovery failed. Recreated empty folders.
- **New Tasks**: None.
- **Risks**:
  - **HIGH**: Source data is lost. Project cannot proceed with content generation until data is restored.
- **Next 3 Tasks**:
    1. Configure Tailwind for Rebel theme.
    2. Create `convert-stories-rebel.js` script.
    3. Process source `.docx` files (Blocked by missing data).

## Session Summary 2025-11-21 (Afternoon)

- **Changes**:
  - Created `convert-stories-rebel.js` script to parse .docx files into JSON (10 characters processed).
  - Fixed backstory extraction to capture full text (removed 500 char limit).
  - Created `convert-images.js` script using sharp library.
  - Converted 10 PNG portraits to WebP format (85-93% file size reduction).
  - Placed optimized images in `/web/public/images/`.
  - Updated JSON imageUrl paths to reference WebP files with species suffixes.
  - Created GitHub repository: `smkun/Rebel-Personnel-Central-Databank`.
  - Pushed 6 commits (247 objects, 39.73 MiB) to remote.
- **New Tasks**:
  - Improve species extraction from .docx files (currently showing "Unknown").
  - Update Character interface in `/packages/types` to match JSON structure.
  - Create API endpoint to serve character data.
- **Risks**:
  - **MEDIUM**: Species field extraction needs improvement for accurate character data.
- **Next 3 Tasks**:
    1. Update Character interface in `/packages/types`.
    2. Create API endpoint to serve character data.
    3. Build Character Grid page (Phase 3).

## Session Summary 2025-11-21 (API & UI Development)

- **Changes**:
  - **API Development**: Created Express server with two endpoints (`GET /api/characters`, `GET /api/characters/:id`).
  - **Species Extraction Fix**: Updated `convert-stories-rebel.js` to extract species from PNG filenames (e.g., `DavinKorr-Human.png` → `Human`). All 10 characters now have correct species (Human, Ewok, Rhodian, Wookie, Sullustan, Bothan, Zabrak, TwiLek).
  - **Character Grid Page**: Built responsive grid with `CharacterCard` component featuring hover effects, species badges, and Rebel theme styling (yellow/red borders).
  - **Character Detail Page**: Created two-column layout with sticky sidebar, full backstory display, and character stats. Integrated React Router with routes (`/`, `/character/:id`).
  - **BaseLayout Component**: Created shared layout component for consistent header/footer across all pages. Refactored both CharacterGrid and CharacterDetail to use it.
  - Pushed 5 new commits to GitHub (9 total commits).
- **New Tasks**:
  - Implement sort functionality for character grid.
  - Add easter eggs from Wings of Defiance campaign.
  - Deploy to production.
- **Risks**:
  - **LOW**: Tailwind v4 linting warnings in `web/src/index.css` (non-blocking).
  - **LOW**: 2 moderate npm security vulnerabilities in web dependencies (need audit).
- **Next 3 Tasks**:
    1. Implement sort functionality (by name, species, affiliation).
    2. Add Wings of Defiance easter eggs to UI.
    3. Fix Tailwind v4 linting issues.

## Session Summary 2025-11-21 (Evening)

- **Changes**:
  - Updated `BaseLayout` to use the new `ra.png` Rebel Alliance icon from Source Files.
  - Copied `ra.png` to `web/public/images/ra.png` and referenced it in the header.
  - Adjusted image path in `BaseLayout` to `/images/ra.png`.
  - Added image copy commands and committed changes.
- **New Tasks**:
  - Verify icon displays correctly on all pages.
  - Add fallback for missing icon.
- **Risks**:
  - **LOW**: Path mismatches could cause broken image on deployment.
- **Next 3 Tasks**:
    1. Implement sort functionality for character grid.
    2. Add Wings of Defiance easter eggs.
    3. Fix Tailwind v4 linting warnings.

## Session Summary 2025-11-21 (Late Evening - Easter Eggs & Download Feature)

- **Changes**:
  - **Character Sheet Download**: Fixed JSX structure error in `CharacterDetail.tsx` (missing closing div). Added download button that exports character data as JSON with proper filename formatting (`Name_sheet.json`). Rebuilt types package to ensure `fileId` property availability.
  - **Wings of Defiance Easter Eggs**: Added comprehensive console log easter eggs with Rebel Alliance ASCII art border, Leia Organa quote ("Hope is like the sun..."), and Wings of Defiance campaign alert. Implemented Konami code (↑↑↓↓←→←→) that activates special console ASCII art and temporary UI badge (5-second display). Footer already present with "Wings of Defiance // May the Force be with us" tagline.
  - **Project Documentation**: Updated `TASKS.md` to check off Phase 4 tasks (footer, console logs, download feature). Updated "Suggested Next 5 Tasks" section with completion dates.
  - **Build Verification**: All builds passing (666ms build time, 183.97 kB bundle size).
- **New Tasks**:
  - Fix Tailwind v4 linting warnings (CJS deprecation, module type).
  - Run npm audit and address 2 moderate security vulnerabilities.
  - Verify mobile responsiveness across character grid and detail pages.
  - Implement sort functionality for character grid (by name, species, affiliation).
- **Risks**:
  - **LOW**: Tailwind v4 CJS deprecation warning (non-blocking, performance overhead).
  - **LOW**: PostCSS module type warning (add `"type": "module"` to web/package.json).
  - **LOW**: 2 moderate npm security vulnerabilities in web dependencies.
- **Next 3 Tasks**:
    1. Fix Tailwind v4 linting warnings and PostCSS module type issue.
    2. Run npm audit and fix security vulnerabilities.
    3. Verify mobile responsiveness and add breakpoint testing.

## Session Summary 2025-11-21 (Night - Star Wars Font Integration & Enhanced Easter Eggs)

- **Changes**:
  - **PDF Download Fix**: Changed character sheet download from JSON export to actual PDF links. Copied 10 character sheet PDFs from Source Files to `web/public/pdfs/`. Updated `convert-stories-rebel.js` to include PDF path matching logic. Modified download button in `CharacterDetail.tsx` to use `<a>` tag with PDF hrefs instead of JSON blob generation.
  - **Image Display Fix**: Changed `object-cover` to `object-contain` in both `CharacterDetail.tsx` and `CharacterCard.tsx` to prevent character portrait cropping (fixed Rytar Fenn head cutoff issue).
  - **Wings of Defiance Campaign Page**: Created dedicated `/wings-of-defiance` route with full campaign story. Built `extract-wings-story.js` script using Mammoth.js to extract 50,397 character story from `WingsOfDefiance.docx`. Created `WingsOfDefiance.tsx` page component with banner image, campaign header, and full story text. Updated Rebel Alliance icon to navigate to campaign page instead of showing popup.
  - **Star Wars Font Implementation**: Copied "Distant Galaxy" and "Distant Galaxy Symbols" (Aurebesh) fonts from Source Files to `web/public/fonts/`. Added @font-face declarations in `index.css`. Updated Tailwind config with `font-heading` (Distant Galaxy) and new `font-symbols` (Aurebesh) classes. All site headings now use authentic Star Wars font.
  - **Enhanced Konami Code Easter Egg**: Secret message "Secret Wings of Defiance unlocked! May the Force be with you." now permanently displayed in unreadable Aurebesh symbols. When Konami code (↑↑↓↓←→←→) is entered, message smoothly transitions to readable English for 5 seconds with console log "Message translated from Aurebesh!", then reverts to symbols. Added smooth transition animation between fonts.
  - **Code Quality**: Fixed Tailwind warning by updating `flex-shrink-0` to `shrink-0` in BaseLayout. Removed emojis from Konami code popup message per user request.
- **New Tasks**:
  - Consider adding more Aurebesh text throughout site for immersion.
  - Add font preloading for better performance.
  - Test font rendering across different browsers and devices.
- **Risks**:
  - **LOW**: Custom fonts may increase initial page load time (mitigated by browser caching).
  - **LOW**: Aurebesh symbols font may not render correctly on all browsers (fallback to monospace).
  - **LOW**: PDF paths must remain consistent for download functionality.
- **Next 5 Tasks**:
    1. Fix Tailwind v4 linting warnings and PostCSS module type issue.
    2. Add font preloading (`<link rel="preload">`) for Star Wars fonts to improve performance.
    3. Test PDF downloads across all 10 characters.
    4. Run npm audit and fix security vulnerabilities.
    5. Verify mobile responsiveness and Wings of Defiance page layout on small screens.

## Session Summary 2025-11-21 (Late Night - Static Build & Production Deployment)

- **Changes**:
  - **Static Site Conversion**: Removed API server dependency entirely. Converted site to fully static build by:
    - Copied character data JSON to `web/src/data/all-characters.json`
    - Updated `CharacterGrid.tsx` and `CharacterDetail.tsx` to import JSON directly instead of fetching from API
    - Removed all `useState`, `useEffect`, and API fetch calls
  - **HashRouter Migration**: Switched from `BrowserRouter` to `HashRouter` in `App.tsx` to enable deployment without server-side routing configuration. URLs now use hash format: `https://32gamers.com/rpcd/#/character/davin-korr`
  - **Production Path Fixes**: Multiple iterations to fix asset paths for subdirectory deployment:
    - Added `base: '/rpcd/'` to `vite.config.ts`
    - Updated all image URLs in `all-characters.json` from `/images/` to `/rpcd/images/`
    - Updated all PDF URLs in `all-characters.json` from `/pdfs/` to `/rpcd/pdfs/`
    - Fixed Rebel Alliance icon paths in `BaseLayout.tsx` and `WingsOfDefiance.tsx` to use `/rpcd/images/ra.png`
    - Build command now requires explicit `--base=/rpcd/` flag: `npm run build -- --base=/rpcd/`
  - **Production Deployment**: Site now deploys as static files to `https://32gamers.com/rpcd/` without requiring any server configuration, API endpoints, or .htaccess files.
- **Technical Decisions**:
  - **React over Astro**: Originally intended to match ICSD's Astro stack, but proceeded with React due to existing implementation. HashRouter workaround enables static deployment without server-side routing.
  - **Hardcoded /rpcd/ paths**: Asset paths are hardcoded for the specific deployment subdirectory. This means the site is not portable to different base URLs without rebuilding.
- **Build Artifacts**:
  - `web/dist/` contains production-ready static files
  - Bundle size: ~357 KB JS, ~16 KB CSS
  - All fonts, images, and PDFs copied to dist folder
- **Risks**:
  - **MEDIUM**: HashRouter URLs contain `#` which may affect SEO and shareability
  - **LOW**: Hardcoded paths require rebuild for different deployment locations
- **Lessons Learned**:
  - Vite's `base` config in `vite.config.ts` may not apply during build without explicit `--base` flag
  - BrowserRouter requires server-side fallback routing; HashRouter works for pure static hosting
  - All asset references (images, PDFs, fonts) must include base path for subdirectory deployments
- **Deployment Steps**:
    1. Run `cd web && npm run build -- --base=/rpcd/`
    2. Upload contents of `web/dist/` to server's `/rpcd/` directory
    3. Access at `https://32gamers.com/rpcd/`
