# Product Requirement Document (PRD): Rebel Personnel Central Databank (RPCD)

## 1. Executive Summary
The **Rebel Personnel Central Databank (RPCD)** is a secure, decentralized digital archive designed to track and display personnel data for the Alliance to Restore the Republic. It serves as a "sister site" to the existing Imperial Central Security Databank (ICSD), utilizing the same underlying technology but presenting a distinct, defiant aesthetic that represents the Rebel cause.

## 2. Problem Statement
The current ICSD represents the oppressive, sterile nature of the Empire. Rebel operatives need a platform that:
- Inspires hope and defiance.
- Showcases the diversity and heroism of the Alliance.
- Is easily maintainable by using the existing ICSD codebase.

## 3. Goals & Objectives
- **Launch RPCD**: Deploy a fully functional static site.
- **Rebel Aesthetic**: Implement a visual theme distinct from the Empire (warm, gritty, organic vs. cold, sterile, mechanical).
- **Character Roster**: Feature 10 specific Rebel operatives with detailed backstories and portraits.
- **Shared Architecture**: Maintain 100% code parity with ICSD for ease of maintenance, using config-based theming.

## 4. User Stories
| As a... | I want to... | So that... |
| :--- | :--- | :--- |
| **Rebel Leader** | View a roster of available operatives | I can assign missions effectively. |
| **New Recruit** | Read inspiring backstories of heroes | I feel motivated to fight for the cause. |
| **Developer** | Use the same codebase for both sites | I can maintain features in one place. |
| **User** | Discover "Wings of Defiance" easter eggs | I can immerse myself in the campaign lore. |

## 5. Functional Requirements

### 5.1 Personnel Archive (Landing Page)
- **Grid Layout**: Display character cards with portraits and names.
- **Sorting**: Sort by "Last Updated" or name (inherited from ICSD).
- **Visuals**: "Rebel" themed headers, footers, and card styles.

### 5.2 Personnel Dossier (Detail Page)
- **Content**: Display full backstory, character image, and summary.
- **Navigation**: Easy return to the main archive.
- **Metadata**: Show "Last Updated" date and character role.

### 5.3 Content Management
- **Import Script**: Automated script to convert `.docx` source files into `.mdx` content.
- **Image Optimization**: Automated processing of character portraits.

## 6. Technical Specifications

### 6.1 Tech Stack
- **Framework**: Astro (Static Site Generator)
- **Styling**: Tailwind CSS (v4)
- **Content**: MDX (Markdown + JSX)
- **Build Tool**: Vite

### 6.2 Data Structure
- **Content Collection**: `src/content/stories`
- **Schema**:
  ```typescript
  {
    title: string;
    character: string;
    lastUpdated: Date;
    portrait: string; // Path to image
    summary: string;
  }
  ```

## 7. Design Guidelines

### 7.1 Color Palette
| Role | Imperial (ICSD) | Rebel (RPCD) | Hex (RPCD) |
| :--- | :--- | :--- | :--- |
| **Background** | Black (`#0A0A0A`) | Warm Black (`stone-900`) | `#1c1917` |
| **Panel** | Dark Grey (`#161A1D`) | Dark Stone (`stone-800`) | `#292524` |
| **Accent** | Imperial Red (`#D93A3A`) | Rebel Gold (`yellow-500`) | `#eab308` |
| **Alert** | Red (`#D93A3A`) | Rebel Red (`red-500`) | `#ef4444` |
| **Text** | White / Grey | White / Warm Grey | `#ffffff` / `#a8a29e` |

### 7.2 Typography
- **Headings**: *Rajdhani* (Technical, sci-fi feel)
- **Body**: *Exo 2* (Readable, modern)
- **Monospace**: *Roboto Mono* (Data, code)

## 8. Content Strategy

### 8.1 Character Roster
1. **Davin Korr**: Human operative.
2. **Deeka of Bright Tree**: Ewok scout.
3. **Eddick Kael**: Rodian marksman.
4. **Garron Vosh**: Human tactician.
5. **Hakk Garak**: Wookiee warrior.
6. **Rytar Fenn**: Sullustan pilot.
7. **Torvok Brell**: Bothan spy.
8. **Verik Jallo**: Human soldier.
9. **Vos Tarsk**: Zabrak mercenary.
10. **Zenn Kiaran**: Twi'lek specialist.

### 8.2 Easter Eggs
- **Footer**: "Authorized by Mon Mothma" (replacing ISB authorization).
- **Console Logs**: "Secure Channel Established" messages.

## 9. Risks & Mitigation
- **Risk**: Design divergence makes merging upstream changes difficult.
  - *Mitigation*: Use Tailwind config for theming variables (`rebel-*` vs `ic-*`) to keep layout markup identical.
- **Risk**: Content format changes in `.docx` files.
  - *Mitigation*: Robust error handling in `convert-stories-rebel.js`.
