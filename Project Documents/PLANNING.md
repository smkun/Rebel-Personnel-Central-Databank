# Technical Planning: Rebel Personnel Central Databank (RPCD)

## Vision
The Rebel Personnel Central Databank (RPCD) is a static, secure, and inspiring digital archive that honors the heroes of the Alliance. It delivers a distinct, gritty "Rebel" aesthetic that stands in defiance of the Empire's sterile order. The site serves as a rallying point for operatives, providing accessible dossiers on key personnel from the Wings of Defiance campaign.

## Tech Stack
- **Monorepo**: NPM Workspaces
- **Web Client (`/web`)**: Vite + React + TypeScript (Static SPA)
- **Routing**: HashRouter (for static hosting without server configuration)
- **Styling**: Tailwind CSS v4 with custom Rebel theme
- **Fonts**: Distant Galaxy (Star Wars style), Aurebesh Symbols
- **Shared Packages**:
    - `/packages/types`: Shared TypeScript definitions
- **Build Output**: Static files deployable to any web server

> **Note**: Originally intended to use Astro (matching the ICSD project), but React was implemented instead. HashRouter enables static deployment without server-side routing configuration.

## Components and Boundaries
- **Web (`/web`)**:
    - React-based SPA for the personnel databank
    - Static JSON import for character data (no runtime API calls)
    - HashRouter for client-side routing
    - Tailwind CSS with custom Star Wars theming
- **API (`/api`)** (DEPRECATED):
    - Originally created for development
    - Not used in production - site is fully static
- **Shared (`/packages/types`)**:
    - Common interfaces for Character type

## Current Architecture (Production)
```
User Request → Static HTML → HashRouter → React Components → Static JSON Data
```

No server-side processing required. All data is bundled at build time.

## Roadmap
**Completed**:
- Character Grid with responsive layout
- Character Detail pages with PDF downloads
- Wings of Defiance campaign story page
- Star Wars fonts and Aurebesh easter egg
- Konami code easter egg with font translation
- Static production deployment

**Future Considerations**:
- Font preloading for performance
- Additional Aurebesh text throughout site
- Search/filter functionality

## Data Flow
1. **Source Data**: `.docx` files processed by `convert-stories-rebel.js` into JSON
2. **Build Time**: JSON imported directly into React components
3. **Runtime**: No API calls - all data bundled in JavaScript

## Deployment
- **Target**: `https://32gamers.com/rpcd/`
- **Build Command**: `cd web && npm run build -- --base=/rpcd/`
- **Output**: `web/dist/` folder (upload contents to server)
- **Requirements**: Static file hosting only (no Node.js, no server config)

### Important Path Configuration
All asset paths are hardcoded for `/rpcd/` subdirectory:
- Images: `/rpcd/images/`
- PDFs: `/rpcd/pdfs/`
- Fonts: `/rpcd/fonts/`

To deploy to a different path, update:
1. `vite.config.ts` base setting
2. `all-characters.json` image/PDF URLs
3. Component hardcoded paths (BaseLayout, WingsOfDefiance)

## Decisions and Rationale
- **React + Vite**: Standard, performant stack. Provides good developer experience.
- **HashRouter over BrowserRouter**: Enables static hosting without .htaccess or server configuration. Trade-off: URLs contain `#` character.
- **Static JSON Import**: Eliminates API dependency, reduces complexity, improves performance.
- **Hardcoded Paths**: Simplifies deployment to known location. Trade-off: requires rebuild for different base paths.
- **Monorepo Structure**: Retained for potential future expansion, though currently only web package is deployed.

## Comparison with ICSD (Imperial Central Security Databank)
| Aspect | ICSD | RPCD |
|--------|------|------|
| Framework | Astro | React + Vite |
| Routing | Static HTML files | HashRouter (SPA) |
| Data | MDX files | JSON import |
| URLs | Clean paths | Hash-based (`/#/`) |
| Server Config | None needed | None needed |

## Open Questions Resolved
- ✅ **"Wings of Defiance" integration**: Full campaign story page at `/wings-of-defiance`
- ✅ **Static vs Dynamic**: Chose static with bundled JSON
- ✅ **Deployment complexity**: Resolved with HashRouter

## Known Limitations
- HashRouter URLs contain `#` which may affect SEO
- Asset paths hardcoded for `/rpcd/` subdirectory
- No server-side rendering (client-side only)
- Fonts not preloaded (potential performance improvement)
