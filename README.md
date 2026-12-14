KronoSAT — Adaptive Digital SAT Simulator & Study Platform

KronoSAT is a web-based Digital SAT practice simulator built with React. It combines a Bluebook-inspired exam interface, multistage adaptive testing (MST) routing and scoring on the 400–1600 scale, built-in test-taking tools (including a draggable calculator with Desmos and a coordinate grid with live (x, y) readout), AI-assisted explanations and question generation, an error log, a strategy playbook, and a 1450+ study roadmap.

Key Features

Full 98-Question Adaptive Exam Flow (MST):

Reading & Writing: Module 1 (27 questions, 32 min) → MST routing → Module 2 (27 questions, 32 min).

Scheduled Break: 10-minute intermission between sections (can also be skipped early).

Math: Module 1 (22 questions, 35 min) → MST routing → Module 2 (22 questions, 35 min).

Adaptive Scaling (400–1600): Tracks performance across Upper and Foundation routes and calculates section/total scores with a 400 minimum.

Bluebook-Style Exam Tools:

Passage highlighting in Reading & Writing with color choices and clear button.

Answer choice elimination (strike-through) and question review flags.

Question navigator popover showing answered, unanswered, current, and flagged items.

Toggleable module timer (Hide / Time) and a Math reference formula modal.

Draggable Calculator (Desmos & Quick Calc):

Available in Math modules.

Supports the Desmos Graphing Calculator API with automatic fallback to Quick Calc if external scripts are blocked or unavailable.

Includes an on-screen numeric keypad (0–9), operators, variables (x, y), common math templates, axis labels/ticks, and cursor hover/click (x, y) coordinate readout in Quick Calc.

AI Tutor, Error Log, Playbook & 1450+ Roadmap:

Post-exam breakdown with question-by-question explanations and per-question AI follow-up chat.

Optional AI variant generation supporting Gemini or OpenAI-compatible API keys (with local fallback when no key is provided).

Error Log to save missed questions and takeaways, Playbook for pacing and Desmos tips, and a 1450+ Roadmap checklist.

Bilingual UI toggle (RU / EN).

Tech Stack

React (Hooks: useState, useEffect, useRef, useMemo, useCallback)

JavaScript (ES6+)

Tailwind CSS (utility styling in a dark theme)

lucide-react (UI icons)

Desmos Graphing Calculator API (external script integration with fallback)

Getting Started

Place KronoSAT.jsx inside a React project (such as Vite or Create React App) and render it as your main component.

Ensure lucide-react and Tailwind CSS are configured in your project environment.

Start the dev server and open the app in your browser:

npm install lucide-react
npm run dev


Project Structure

KronoSAT.jsx — Complete single-file application containing localization strings (RU/EN), study roadmap and playbook data, the 98-question adaptive bank and MST scoring logic, the draggable Desmos/Quick Calc modal, AI integration, and the exam/review views.

README.md — Project overview, features, and setup guide.

Notes

AI features and external Desmos loading depend on network access and optional API configuration in API Settings; local question sets and Quick Calc remain available as fallbacks.
