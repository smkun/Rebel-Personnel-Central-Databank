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
