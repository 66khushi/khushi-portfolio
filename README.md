# Khushi Chaturvedi — Personal Website

A warm, editorial, human-centered personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```

## Easy Customization Guide

All personal details, project descriptions, social URLs, and asset paths live in a single file:

- **`src/data/portfolio.js`**

### 1. Replace Profile Photograph
1. Place your portrait photo at `public/images/profile.jpg` (recommended ratio: `4:5`, e.g. `800 × 1000` or higher).
2. In `src/data/portfolio.js`, change:
   ```js
   photo: null,
   ```
   to:
   ```js
   photo: '/images/profile.jpg',
   ```

### 2. Replace Resume PDF
Replace the starter file at:
```
public/resume/Khushi_Chaturvedi_Resume.pdf
```
with your latest resume PDF using the same filename (or update `PROFILE.resumeUrl` in `src/data/portfolio.js`).

### 3. Add LinkedIn & GitHub Links
In `src/data/portfolio.js`:
```js
socials: {
  linkedin: 'https://www.linkedin.com/in/your-handle',
  github: 'https://github.com/your-handle',
},
```

### 4. Add Project Screenshots, Demos, or Repo Links
1. Save images into `public/images/projects/`.
2. For any entry in `PROJECTS` inside `src/data/portfolio.js`, set:
   ```js
   screenshot: '/images/projects/your-image.png',
   githubUrl: 'https://github.com/your-handle/repo',
   demoUrl: 'https://your-demo-url.com',
   ```

## Project Structure

```text
public/
  images/
    projects/        # Drop project screenshots or demos here
  resume/
    Khushi_Chaturvedi_Resume.pdf
src/
  components/
    About.jsx
    ArchitectureFlow.jsx
    Contact.jsx
    Education.jsx
    Experience.jsx
    Exploring.jsx
    Hero.jsx
    Navbar.jsx
    Projects.jsx
    Reveal.jsx
    Skills.jsx
  data/
    portfolio.js     # Central configuration & content
  App.jsx
  index.css          # Theme tokens & typography
  main.jsx
```

## Deploy to Vercel

### Option A: Via GitHub (Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the prompts to deploy directly from your terminal.
