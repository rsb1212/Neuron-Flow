Neuron Flow — Learn AI & ML from Scratch
===========================================

A complete, zero-build, interactive web learning platform covering:
- Warm-up & ML Lab track (15 lessons + 5 interactive canvas demos)
- 49-lesson Core Course:
  * Python Course (Lessons 1–9)
  * NLP & RNNs (Lessons 10–20)
  * GenAI & LangChain (Lessons 21–40)
  * Advanced GenAI (Lessons 41–49)

Project Structure
-----------------
neuron-school/
  index.html         Main HTML shell (Home, Curriculum, ML Lab, Progress, Lessons)
  README.txt         Project overview and run instructions
  assets/
    favicon.svg      Brand logo & browser tab icon
  css/
    styles.css       Responsive design system with light/dark theme tokens
  js/
    lessons.js       All 64 lessons, real quizzes, explanations & challenges
    theory-resources.js Curated further-reading links for each learning track
    demos.js         Interactive demos (canvas labs, AI/ML/DL rings, 7-step flow)
    highlight.js     Offline Python & Cypher syntax highlighter
    app.js           Hash router, sidebar, search modal, progress & localStorage

How to Run
----------
1. Double-click index.html to open it directly in any modern browser.
   (No install, no Node.js, no build step required.)
2. Optional local server:
   python -m http.server 8000
   Then open http://localhost:8000

Key Features
------------
- Clean multi-view website: Home, Full Curriculum, Interactive ML Lab, Progress & Lesson Workspace
- Collapsible curriculum sidebar on desktop + slide-over drawer on mobile
- Quick search modal (press Ctrl+K or Cmd+K)
- Syntax-highlighted code editor with line numbers, copy button & Google Colab launcher
- Real topic-specific quizzes with instant explanations on all 64 lessons
- Curated deep-dive reading links in the theory guides, plus practical Python module file examples
- Interactive canvas demos: add points in Linear Regression, drop ball in Gradient Descent,
  live decision boundary heatmap in k-NN, and animated pulses in the Neural Network
- Per-lesson personal study notes, bookmarks, dark/light theme toggle
- Local progress tracking with JSON backup export, import, and reset

Notes
-----
- Progress, bookmarks, theme preference, and notes are stored in browser localStorage.
- Existing completion progress saved under key "ns-done" is preserved automatically.
- An internet connection is only needed for Google Colab (colab.new) and Google Fonts.
- Deploy by uploading the entire neuron-school folder to GitHub Pages, Netlify, or Vercel.
