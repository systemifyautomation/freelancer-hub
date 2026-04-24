# Freelancer Hub

This project is for supporting freelancers and agencies deliver better results to their clients and leads.

A platform for AI automation freelancers and agencies to manage their clients, builds, deliverables, and marketing content. Backend integration via n8n webhooks. Single-user, no login required.

## Tech Stack

- **React 18** + **Vite**
- **React Router v6**
- **Tailwind CSS v3** (dark mode via class strategy)
- **Lucide React** (icons)
- **Context API** for theme/settings and app data

## Features

- **Dashboard** – Overview stats and quick actions
- **Clients** – Manage client records with search and filter
- **Builds** – Track project builds per client
- **Deliverables** – Manage deliverables linked to builds
- **Online Presence** – Generate and manage blog, LinkedIn, and Instagram posts via n8n
- **Outreach** – Manage niches with ICP, offers, and email sequences
- **Brand Identity** – Store business branding details
- **Team** – Manage team members and roles
- **Settings** – Theme toggle, accent color, and n8n webhook URLs

## Getting Started

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your n8n webhook URLs:

```bash
cp .env.example .env
```

## Build

```bash
npm run build
```
