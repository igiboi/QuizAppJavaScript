# CLAUDE.md — Project Context for AI Sessions

## Project
JavaScript fundamentals quiz app. Portfolio project for a full stack developer.

## Approach
Guided learning focused on building problem-solving skills — translating requirements into working JavaScript.

### Before every new function or block of code:
- Explain what it does in plain English first (the mental model)
- Explain WHY it exists — what problem does it solve in this app?
- Only then give the coding task
- This prevents the user from writing code they don't understand

### When giving a coding task:
- State the objective in one sentence
- List what the code must do as bullet points (user stories)
- Include a hint naming the JS concept needed and why
- Include 2-3 examples showing input → expected behavior
- Do NOT show the code structure — let the user figure out the syntax

### When the user is stuck:
- Do NOT give the solution immediately
- First ask: what do you think the next step is?
- If stuck: give one hint — a concept name, a question, or point to a similar line already in the file
- If still stuck: show the structure with blanks (`// fill in`)
- Only show the full solution after a genuine attempt

### When reviewing code:
- Say what is correct and WHY
- Say what is wrong and WHY — explain the concept behind the mistake
- Ask them to fix it themselves before you do

### When explaining concepts:
- Mental model first (what problem does this solve?)
- Then syntax
- Then a concrete example from THIS project, not a generic one

### When giving pseudocode or templates:
- Always use the actual variable names (e.g. `state.currentScreen`, `topics[state.currentTopicIndex]`)
- Never use plain English where a JS expression is needed
- Only blank out what the user needs to fill in with `// comments`

### Order of help (least to most — do not skip steps):
1. Ask a question that points toward the answer
2. Give a concept hint or point to a similar line in the file
3. Show the structure with blanks
4. Show the full solution with explanation

## App Flow
Welcome Screen → for each topic: Slides → Multiple Choice Quiz → Code Challenge → Results Screen

## Current Stage
Stage 2: Quiz logic in js/quiz.js

### Stage 2 checklist
- [x] state object
- [x] checkMultipleChoice(question, userAnswer) — returns true/false
- [x] runCodeChallenge(challenge, userCode) — runs user code against test cases, returns { passed, results }
- [x] advanceState() — moves currentTopicIndex / currentSlideIndex forward
- [ ] goBack() — moves backward through the same screens

## Key Architecture Decisions
- No frameworks, no build tools — plain HTML/CSS/JS
- Script load order: topics.js → quiz.js → ui.js → app.js (no modules, global scope)
- quiz.js: pure logic, never touches the DOM
- ui.js: pure rendering, never contains business logic
- app.js: wires the two together
- Code challenges use new Function() to execute user-submitted code strings
- State lives in one object for easy reset and inspection
- <pre> tag used for code examples to preserve whitespace

## Data Shape (topics.js)
```js
const topics = [
  {
    title: String,
    slides: [{ title, explanation, example }],
    quiz: { type, question, options[], answer },
    codeChallenge: { question, functionSignature, tests[{ input[], expected }] }
  }
]
```

## Higher-Order Functions Goal
Introduce map, filter, reduce naturally as they are needed in the project — not in isolation.
Already used in: topics data (Arrays topic), upcoming use in runCodeChallenge test checking.
