# Assignment 1 — Personal Portfolio

A responsive personal portfolio website built with React (JSX only) and external CSS, featuring Debanjan Das's academic profile at Techno India University.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-01-personal-portfolio/
- **Repository:** https://github.com/debanjan-ti/assignment-01-personal-portfolio

## Features
- Sticky responsive navigation bar with mobile hamburger menu
- Hero header with academic summary card (ID, program, section, batch)
- About Me, Education & Coursework, Skills, and Contact sections
- Client-side email draft composer (`mailto:` link)
- 7 reusable JSX components styled strictly with external CSS (`src/styles/portfolio.css`)

## Tech Stack
- React 18 (JSX)
- Vite 6
- External CSS3 (responsive grid & media queries)

## Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Project Structure
```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Header.jsx
│   ├── About.jsx
│   ├── Education.jsx
│   ├── Skills.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── styles/portfolio.css
├── App.jsx
└── main.jsx
```
