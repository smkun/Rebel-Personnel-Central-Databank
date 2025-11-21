# Technical Planning: Rebel Personnel Central Databank (RPCD)

## Vision
The Rebel Personnel Central Databank (RPCD) is a static, secure, and inspiring digital archive that honors the heroes of the Alliance. It leverages the existing Imperial codebase to ensure maintainability while delivering a distinct, gritty "Rebel" aesthetic that stands in defiance of the Empire's sterile order. The site serves as a rallying point for operatives, providing accessible dossiers on key personnel.

## Tech Stack
- **Monorepo**: NPM Workspaces
- **Web Client (`/web`)**: Vite + React + TypeScript
- **API Server (`/api`)**: Node.js + TypeScript
- **Shared Packages**:
    - `/packages/types`: Shared TypeScript definitions
- **Tooling**:
    - ESLint + Prettier
    - Vitest (Testing)
    - GitHub Actions (CI)

## Components and Boundaries
- **Web (`/web`)**:
    - React-based SPA for the personnel databank.
    - Uses shared types for API responses.
- **API (`/api`)**:
    - Node.js server handling data requests.
    - Serves character data.
- **Shared (`/packages/types`)**:
    - Common interfaces for Character, Story, etc.

## Roadmap
**Now** — current sprint focus
**Next** — upcoming features
**Later** — larger bets

## External Services and Data Flow
1.  **Source Data**: `.docx` files processed into JSON/DB (TBD).
2.  **API**: Serves data to the Web client.
3.  **Web**: Fetches data from API and renders UI.

## Decisions and Rationale
- **React + Vite**: Standard, performant stack for dynamic web apps.
- **Node + TS API**: Separation of concerns, allows for future backend logic expansion.
- **Monorepo**: Shared types ensure type safety across frontend and backend.
- **NPM Workspaces**: Native support for monorepo management.

## Open Questions and Risks
- **Risk**: Increased complexity vs Static Site.
    - *Mitigation*: Keep API simple, focus on static data serving initially.
- **Question**: "Wings of Defiance" integration depth?
    - *Next Step*: Consult with user on specific easter eggs or campaign logs to add beyond the current footer reference.
