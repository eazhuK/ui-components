# UI Design Preference Configurator

## Overview
A modern, guided UI design-preference configurator built with React 19, Vite, TypeScript, and Tailwind CSS v4.

## Purpose
Allows users to configure and preview design system preferences step-by-step through a responsive wizard flow, review answers, and export a finalized design configuration report.

## Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler / Dev Server**: Vite 8
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4
- **State Management**: React Context + Reducer (`ConfiguratorContext`)

## Installation & Running
```bash
cd ui-components-main
npm install
npm run dev
```

## Folder Structure
```
ui-components-main/
├── src/
│   ├── app/                  # Router tree, route paths, guards
│   ├── components/           # UI, layout, and wizard components
│   ├── features/configurator/# Configurator state, steps registry, domain types
│   ├── layouts/              # AppShell, WizardLayout
│   ├── lib/                  # Utilities (cn, id generation)
│   └── pages/                # Route pages (Dashboard, Wizard, Review, Report, etc.)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Current Status
- Project setup completed
- In-memory wizard workflow and responsive layout implemented
- Full project snapshots can be saved, reopened and deleted during the session
