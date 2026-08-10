# Sampson Kojo Kpe — Portfolio

Personal portfolio website for **Sampson Kojo Kpe**, showcasing software development projects, technical work, and professional contact information.

The site focuses primarily on backend development, systems, and IT support, while also presenting selected web development and full-stack projects.

## Live Website

**Portfolio:** https://sampsonkpedev.vercel.app/

---

## About

This portfolio was built as a custom React application.

It provides:

- A responsive landing page with a personal introduction
- Selected project previews on the home page
- A dedicated projects page divided into **Ongoing** and **Completed** work
- Project technology stacks with colour-coded technology indicators
- GitHub repository and live-demo links
- Detailed project overlays with feature descriptions
- Automatic project image slideshows
- Touch/swipe support for project images on mobile
- Light and dark colour schemes based on the user's system preference
- A contact page with email, telephone, location and social links
- Direct CV download
- Responsive layouts for desktop, tablet and mobile devices

---

## Tech Stack

### Frontend

- **React 19** — UI development
- **TypeScript** — type-safe application development
- **React Router 7** — client-side routing
- **Tailwind CSS 3** — utility-first styling
- **Framer Motion** — animations and gesture interactions
- **Lucide React** — interface icons
- **Poppins** — primary typeface

### Development & Build

- **Vite 8** — development server and production build
- **ESLint 9** — code quality and linting
- **PostCSS**
- **Autoprefixer**

### Deployment

- **Vercel**

---

## Features

### Home

The home page contains:

- Personal introduction
- Professional role
- Short personal statement
- GitHub profile CTA
- Selected project previews
- Technology stack indicators
- GitHub repository links
- Live demo links where available
- Expandable project technology stacks on smaller screens

The project preview intentionally focuses on a small selection of projects rather than displaying the entire portfolio.

---

### Projects

The projects page separates work into:

#### Ongoing

Current projects include:

- **LightPath**
- **Ride-Compare**
- **KAHWƐ by Maritina Foods**

#### Completed

Completed projects include:

- **Priven Wedding Website**
- **Wistech Corporate Website**

Each project contains:

- Project title
- Short description
- Project screenshots
- Key features
- Technology stack
- GitHub repository where available
- Live deployment where available

Selecting a project opens a detailed overlay.

The project overlay includes an image carousel that:

- Automatically advances every three seconds
- Pauses when the user interacts with the image
- Supports touch/swipe gestures on mobile devices
- Supports drag gestures through Framer Motion
- Displays project features and technologies
- Provides GitHub and live-demo links

---

### Contact

The contact page provides:

- Email contact
- Telephone contact
- General location
- GitHub
- LinkedIn
- Instagram
- Pinterest
- Downloadable CV

The contact information uses a responsive grid:

- One column on small screens
- Two columns on medium screens
- Three columns on larger screens

The CV is stored in the `public` directory so that it can be accessed directly from the deployed site.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── icons/
│   │   ├── github-dark.png
│   │   ├── github-light.png
│   │   ├── instagram.png
│   │   ├── linkedin.png
│   │   └── pinterest.png
│   │
│   ├── favicon-dark.png
│   ├── favicon-light.png
│   │
│   ├── project-1.png
│   ├── project-1b.png
│   ├── project-1c.png
│   ├── project-1d.png
│   │
│   ├── project-2.png
│   ├── project-2b.png
│   ├── project-2c.png
│   ├── project-2d.png
│   ├── project-2e.png
│   ├── project-2f.png
│   │
│   ├── project-3.png
│   ├── project-3b.png
│   ├── project-3c.png
│   ├── project-3d.png
│   ├── project-3e.png
│   ├── project-3f.png
│   │
│   ├── project-4.png
│   ├── project-4b.png
│   ├── project-4c.png
│   ├── project-4d.png
│   ├── project-4e.png
│   │
│   ├── project-5.png
│   ├── project-5b.png
│   ├── project-5c.png
│   ├── project-5d.png
│   ├── project-5e.png
│   ├── project-5f.png
│   ├── project-5g.png
│   └── project-5h.png
│
│   └── SAMPSON_KPE_CURRICULUMVITAE.pdf
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   └── Navbar.tsx
│   │
│   ├── pages/
│   │   ├── Contact.tsx
│   │   ├── Home.tsx
│   │   └── Projects.tsx
│   │
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .vscode/
│   └── settings.json
│
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts