# JavaScript Fundamentals Quiz App

A portfolio project — an interactive learning app that teaches JavaScript fundamentals through lessons, quizzes, and coding challenges.

## What It Does

For each of 6 JavaScript topics, the app:
1. Walks the user through lesson slides (explanation + code example)
2. Gives a multiple choice quiz question
3. Presents a coding challenge the user solves in a live editor

## Topics Covered

1. Variables and Strings
2. Booleans and Numbers
3. Functions
4. Arrays
5. Objects
6. Loops

## Project Structure

```
QuizAppJavaScript/
├── index.html        — entry point
├── style.css         — all styles
├── data/
│   └── topics.js     — all lesson content, quiz questions, and code challenges
└── js/
    ├── app.js        — wires everything together, runs the app
    ├── quiz.js       — state management and quiz logic
    └── ui.js         — DOM rendering
```

## How to Run

Open `index.html` in a browser. No build tools, no dependencies.

## Tech Stack

Plain HTML, CSS, and JavaScript — no frameworks, no libraries.

## Build Stages

- [x] Stage 1: Data structure (`topics.js`)
- [ ] Stage 2: Quiz logic (`quiz.js`)
- [ ] Stage 3: DOM rendering (`ui.js`, `app.js`)
- [ ] Stage 4: Styling (`style.css`)
