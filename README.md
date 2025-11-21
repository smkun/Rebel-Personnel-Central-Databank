# Rebel Personnel Central Databank (RPCD)

A Star Wars-themed personnel database showcasing heroes of the Rebel Alliance from the "Wings of Defiance" Star Wars d6 campaign.

**Live Site**: [https://32gamers.com/rpcd/](https://32gamers.com/rpcd/)

## Features

- **Character Grid**: Browse 10 detailed character dossiers with portraits and species information
- **Character Details**: Full backstories with PDF character sheet downloads
- **Wings of Defiance**: Complete campaign story page
- **Star Wars Theming**: Authentic Distant Galaxy fonts and Rebel aesthetic
- **Easter Eggs**: Konami code (↑↑↓↓←→←→) translates Aurebesh symbols to English

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS v4 |
| Routing | React Router (HashRouter) |
| Fonts | Distant Galaxy, Aurebesh Symbols |
| Package Manager | npm Workspaces (Monorepo) |

## Project Structure

```text
├── web/                    # React frontend (deployed)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── data/           # Static JSON character data
│   │   └── index.css       # Tailwind + font definitions
│   ├── public/
│   │   ├── images/         # Character portraits
│   │   ├── pdfs/           # Character sheet PDFs
│   │   └── fonts/          # Star Wars fonts
│   └── dist/               # Production build output
├── api/                    # Express server (deprecated, not used in prod)
├── packages/types/         # Shared TypeScript interfaces
├── scripts/                # Build utilities
│   ├── convert-stories-rebel.js    # .docx to JSON converter
│   └── extract-wings-story.js      # Campaign story extractor
└── Project Documents/      # Planning and task tracking
```

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Development

```bash
# Install dependencies
npm install

# Start development server
cd web && npm run dev
```

The dev server runs at `http://localhost:5173`

### Production Build

```bash
cd web
npm run build -- --base=/rpcd/
```

Output is generated in `web/dist/`

## Deployment

This is a fully static site. No server-side processing required.

### Deploy to /rpcd/ subdirectory

1. Build with the correct base path:

   ```bash
   cd web && npm run build -- --base=/rpcd/
   ```

2. Upload contents of `web/dist/` to your server's `/rpcd/` directory

3. Access at `https://your-domain.com/rpcd/`

### Deploy to different path

To deploy to a different base path (e.g., `/myapp/`):

1. Update `vite.config.ts`:

   ```typescript
   base: '/myapp/',
   ```

2. Update asset paths in `web/src/data/all-characters.json`:
   - Change `/rpcd/images/` to `/myapp/images/`
   - Change `/rpcd/pdfs/` to `/myapp/pdfs/`

3. Update hardcoded paths in:
   - `web/src/components/BaseLayout.tsx` (ra.png icon)
   - `web/src/pages/WingsOfDefiance.tsx` (ra.png icon)

4. Build: `npm run build -- --base=/myapp/`

## Character Data

Characters are sourced from `.docx` files in the `Source Files/` directory and converted to JSON using the conversion script:

```bash
node scripts/convert-stories-rebel.js
```

This generates:

- `api/data/characters/` - Individual character JSON files
- `web/src/data/all-characters.json` - Combined data for static import

### Character Schema

```typescript
interface Character {
  id: string;          // URL-friendly identifier
  fileId: string;      // Rebel Alliance file ID (e.g., "RA-SW-3ABY-1720")
  name: string;        // Character name
  species: string;     // Species (Human, Ewok, Wookie, etc.)
  backstory: string;   // Full character backstory
  affiliation: string; // "Rebel Alliance"
  status: string;      // "Active"
  imageUrl: string;    // Portrait image path
  pdfUrl: string;      // Character sheet PDF path
  createdAt: string;   // ISO timestamp
}
```

## Easter Eggs

### Konami Code

Enter the classic Konami code to activate the easter egg:

**↑ ↑ ↓ ↓ ← → ← →**

This translates the Aurebesh symbol message in the footer to readable English for 5 seconds.

### Console Messages

Open browser developer tools to see:

- Rebel Alliance ASCII art
- Leia Organa quote
- Wings of Defiance campaign alert

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `node scripts/convert-stories-rebel.js` | Convert .docx files to JSON |
| `node scripts/extract-wings-story.js` | Extract campaign story text |

## Architecture Notes

### Why HashRouter?

The site uses `HashRouter` instead of `BrowserRouter` to enable deployment on static hosting without server-side routing configuration. This means URLs contain a `#` character:

- `https://32gamers.com/rpcd/#/` - Home
- `https://32gamers.com/rpcd/#/character/davin-korr` - Character page
- `https://32gamers.com/rpcd/#/wings-of-defiance` - Campaign story

### Static vs Dynamic

The site is fully static - all character data is bundled at build time. There's no runtime API. The `api/` directory exists for historical reasons but is not deployed.

### Comparison with ICSD

This project is a companion to the Imperial Central Security Databank (ICSD). Key differences:

| Aspect | ICSD | RPCD |
|--------|------|------|
| Framework | Astro | React + Vite |
| Routing | Static HTML | HashRouter (SPA) |
| Theme | Imperial (dark, sterile) | Rebel (warm, defiant) |
| Data Format | MDX | JSON |

## License

This project contains fan-created content for the Star Wars universe. Star Wars and all associated names are trademarks of Lucasfilm Ltd.

## Credits

- Character backstories and campaign content from "Wings of Defiance" RPG campaign
- Distant Galaxy font by Davide Canavero
- Built with React, Vite, and Tailwind CSS
