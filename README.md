# Rujal Shrestha - Developer Portfolio

![App Preview](https://imgix.cosmicjs.com/ab6feb10-5325-11f1-8cae-3ba0530d6aa4-autopilot-photo-1556761175-5973dc0f32e7-1779155668017.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, professional developer portfolio built with Next.js 16 and Cosmic CMS. Features a beautiful dark-themed design showcasing projects, skills, and professional work experience.

## Features

- 🎨 Modern dark-themed responsive design
- 💼 Dynamic projects gallery with detail pages
- 🛠️ Skills organized by category with proficiency indicators
- 👔 Professional work experience timeline
- ⚡ Server-side rendering with Next.js 16
- 🎯 TypeScript for type safety
- 📱 Mobile-first responsive design
- 🌐 Powered by Cosmic CMS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0bc251c9307e7d2c5af90e&clone_repository=6a0bc378c9307e7d2c5af954)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience. User instructions: A developer portfolio with projects, skills, work experience, and contact info"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Portfolio". The content is managed in Cosmic CMS with the following object types: projects, skills, work-experience. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic CMS** - Content management
- **Bun** - Package manager and runtime

## Getting Started

### Prerequisites

- Bun installed
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all projects
const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch skills
const { objects: skills } = await cosmic.objects
  .find({ type: 'skills' })
  .depth(1)
```

## Cosmic CMS Integration

This app leverages three Cosmic content types: projects, skills, and work-experience, with full metadata support including images, file uploads, and select fields.

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js.

<!-- README_END -->