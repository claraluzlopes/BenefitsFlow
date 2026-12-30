# BenefitsFlow

An interactive single-page B2B SaaS prototype for insurance brokers reviewing group health plans and sharing renewal recommendations with HR teams. Built with React, Vite, and Tailwind CSS using mock data (no backend required).

## Features

- **Client Account Switcher** — Toggle between mock clients (**Acme Corp** and **Northstar Tech**) from the top navigation bar, updating employee counts, renewal dates, carriers, and plan data.
- **AI Policy Summary** — Displays 3 key changes extracted from a client's renewal PDF with color-coded badges (**Cost Change**, **Coverage Upgrade**, **Action Needed**) and source page references.
- **Group Health Plan Comparison** — Side-by-side comparison table of **Basic**, **Standard**, and **Premium** plans covering:
  - Cost per employee & total company spend
  - Annual deductible (Individual / Family)
  - Out-of-pocket maximum (Individual / Family)
  - Primary care copays & prescription drug tiers
  - Key coverage highlights
  - Interactive **Monthly / Annual** billing toggle
  - Plan selection to set the recommended option for HR
- **Approve & Share with HR Modal** — Generates a ready-to-send email summary tailored to the selected client, billing cycle, and recommended plan, with **Copy Text** and **Send to HR** confirmation states.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Other Scripts

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── mockData.js
    └── components/
        ├── TopBar.jsx
        ├── AiSummaryCard.jsx
        ├── PlanComparisonTable.jsx
        └── ShareModal.jsx
```

## Notes

This repository is a frontend prototype using static mock data located in `src/data/mockData.js`. No live backend, authentication, or email sending service is connected.
