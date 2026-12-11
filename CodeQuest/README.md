# CodeQuest — Gamified Coding Arena

A responsive, premium dark-neon JavaScript learning platform built with separate HTML, CSS and JavaScript files.

## Features

- Dashboard with XP, level, streak and challenge stats
- Coding arena with search and difficulty filters
- Built-in JavaScript editor with runnable code and challenge checks
- Quiz zone with answer feedback and XP rewards
- Daily missions, achievements and leaderboard
- Editable profile and reset-progress control
- Responsive desktop, tablet and mobile layouts
- Progress saved locally in `localStorage`

## Run locally

1. Extract `CodeQuest.zip`.
2. Open the `CodeQuest` folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the VS Code **Live Server** extension.
4. No build step or package installation is required.

## Project structure

```text
CodeQuest/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── progress.js
│   ├── editor.js
│   ├── challenges.js
│   ├── quiz.js
│   └── app.js
├── assets/
│   └── icons/
└── README.md
```

## Important implementation note

The coding runner executes submitted JavaScript inside a hidden sandboxed iframe and enforces a short timeout. This is a portfolio/demo learning environment, not a production-grade secure code execution service. For a public multi-user coding platform, execute untrusted code on an isolated backend with strict resource limits and network restrictions.

The leaderboard uses sample profiles and is local/demo-only. User progress is stored in the current browser and is not synced to an account or server.

## Customization

- Edit challenge prompts and test cases in `js/data.js`.
- Edit quiz questions in `js/data.js`.
- Update visual tokens and colors in `css/style.css`.
- Update responsive breakpoints in `css/responsive.css`.
