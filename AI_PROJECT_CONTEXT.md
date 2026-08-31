# AI_PROJECT_CONTEXT.md

## 1. Project Overview
This project is a personal portfolio website built to showcase projects, blog posts, and technical skills. It features a modern, responsive design with dark/light mode toggling, localization (i18n), and markdown support for blog rendering.

## 2. Tech Stack
- **Core Framework**: React 19, Vite 7
- **Routing**: `react-router-dom` v7
- **Styling**: Tailwind CSS v3 (with PostCSS and Autoprefixer)
- **State Management**: React Context API (used for Theme context)
- **Localization (i18n)**: `react-i18next`, `i18next`
- **Icons**: `lucide-react`
- **Markdown Rendering**: `marked`, `dompurify` (for securely rendering blog content)
- **Language**: JavaScript (ES6+), JSX

## 3. Folder Structure
```
react-portfolio/
├── public/                 # Static assets (images, icons)
├── src/
│   ├── assets/             # Global CSS (`responsive.css`) and local static assets
│   ├── components/         # Reusable React components
│   │   ├── blogs/          # Blog-related components (e.g., BlogDetail)
│   │   ├── common/         # Generic/shared UI components
│   │   ├── context/        # React Context providers (`ThemeContext.jsx`)
│   │   ├── home/           # Components specific to the HomePage (`HeroSection`, `TechStack`, etc.)
│   │   ├── layout/         # Layout wrappers (`Layout.jsx`, Navbar)
│   │   └── projects/       # Project-related components (`ProjectDetail`)
│   ├── data/               # Static data files (`projects.js`, `blogPosts.js`)
│   ├── hook/               # Custom hooks and i18n setup (`i18n.js`)
│   ├── locales/            # Translation JSON files (`en.json`, `vi.json`)
│   ├── pages/              # Route-level components (`HomePage`, `ProjectsPage`, `BlogPage`, `AboutMePage`)
│   ├── App.jsx             # Main application component and route definitions
│   ├── index.css           # Global Tailwind entry point and base styles
│   └── main.jsx            # React root entry point
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.js          # Vite configuration
```

## 4. Key Features & Routes
- **`/` (Home)**: Displays the hero section, project highlights, blog previews, tech stack, and contact footer.
- **`/projects` (Projects)**: A dedicated page listing all portfolio projects.
- **`/projects/:id` (Project Detail)**: A dynamic route showing detailed information, screenshots, and videos for a specific project.
- **`/blogs` (Blogs)**: A page listing all blog posts.
- **`/blogs/:slug` (Blog Detail)**: A dynamic route rendering the content of a specific blog post (supports Markdown).
- **`/aboutme` (About Me)**: A detailed page about the developer's background and experience.

## 5. Data Management
- Content is managed statically using JavaScript arrays and JSON files, meaning no external database is used.
- **Projects Data**: Stored in `src/data/projects.js` as an array of objects containing project metadata (title, description, tech stack, screenshots, videoUrl).
- **Blog Posts Data**: Stored in `src/data/blogPosts.js`.
- **Translations/Localization**: Stored in `src/locales/en.json` and `src/locales/vi.json`.
- **To update content**: Modify the corresponding `.js` or `.json` files in `src/data/` or `src/locales/`.

## 6. Styling Convention
- **Tailwind CSS**: Used primarily for utility-first styling directly within component class names.
- **Dynamic Theming**: Dark/Light mode is handled by conditionally applying Tailwind classes based on the global ThemeContext (e.g., ``className={`${theme === 'dark' ? 'bg-[#0d1117] text-white' : 'bg-gray-50 text-gray-900'}`}``).
- **Global CSS**: Base resets and some custom responsive tweaks are placed in `src/index.css` and `src/assets/responsive.css`.
