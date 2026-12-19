# Lesson Assets Reference

Paste these into new workspaces to bootstrap the shared assets.

## style.css — Key CSS Variables

```css
:root {
  --bg: #fafaf8;
  --fg: #1a1a1a;
  --accent: #326ce5;        /* Kubernetes blue */
  --accent-light: #e8f0fe;
  --success: #1e7e34;
  --danger: #c0392b;
  --warn: #e67e22;
  --code-bg: #1e1e2e;
  --code-fg: #cdd6f4;
  --border: #d1d5db;
  --muted: #6b7280;
}
```

## Callout Classes

```html
<div class="callout callout-tip">
  <strong>💡 Exam Tip</strong> message
</div>
<div class="callout callout-warn">
  <strong>⚠️ Watch out</strong> message
</div>
<div class="callout callout-danger">
  <strong>🚨 Critical</strong> message
</div>
<div class="callout callout-info">
  <strong>🎯 Goal</strong> message
</div>
```

## Exam Weight Badge

```html
<span class="exam-weight">25%</span>
```

## Progress Bar

```html
<div class="progress-bar">
  <div class="progress-bar-fill" style="width:50%"></div>
</div>
```

## Lesson Nav

```html
<nav class="lesson-nav">
  <a href="0001-prev.html">← Lesson N: Previous</a>
  <a href="0003-next.html">Lesson N+2: Next →</a>
</nav>
```

## Full Lesson HTML Skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lesson N — Topic | CKA Course</title>
  <link rel="stylesheet" href="../assets/style.css">
  <script src="../assets/quiz.js" defer></script>
</head>
<body>
<div class="page">

  <header class="lesson-header">
    <div class="breadcrumb">
      <a href="../index.html">⎈ CKA Course</a> › Domain Name
    </div>
    <h1>Lesson Title</h1>
    <div class="meta">
      <span>📘 Lesson N of 13</span>
      <span>⏱ ~35 min</span>
      <span>🎯 Domain: Name <span class="exam-weight">X%</span></span>
    </div>
  </header>

  <div class="progress-bar">
    <div class="progress-bar-fill" style="width:XX%"></div>
  </div>

  <div class="callout callout-info">
    <strong>🎯 Lesson Goal</strong>
    What user will be able to do after this lesson.
  </div>

  <h2>1. First Section</h2>
  <p>Content...</p>
  <pre><code>kubectl example command
# output</code></pre>

  <!-- repeat sections -->

  <h2>🧠 Quiz — Part 1: Concepts</h2>
  <div class="quiz" data-quiz="lesson-q1">
    <h3>Topic — Concepts</h3>
    <!-- quiz questions -->
  </div>
  <button class="quiz-btn" onclick="checkQuiz('lesson-q1')">Check Answers</button>
  <button class="quiz-btn" onclick="resetQuiz('lesson-q1')"
          style="background:#6b7280;margin-left:.5rem">Reset</button>
  <div id="lesson-q1-score"></div>

  <h2>📖 Primary Source</h2>
  <p><a href="https://kubernetes.io/docs/..." target="_blank">kubernetes.io — Topic</a></p>

  <div class="callout callout-tip">
    <strong>💬 Ask your teacher!</strong>
    Want deeper examples? Ask a follow-up!
  </div>

  <nav class="lesson-nav">
    <a href="NNNN-prev.html">← Lesson N: Prev</a>
    <a href="NNNN-next.html">Lesson N+2: Next →</a>
  </nav>

</div>
</body>
</html>
```

## quiz.js — Key Functions

```javascript
checkQuiz('quiz-id')   // check answers, show score
resetQuiz('quiz-id')   // clear all answers, hide score
```

## Q&A Entry Template

```html
<div class="qa-item">
  <div class="qa-q" onclick="toggle(this)">
    <span><span class="lesson-tag">L9</span> Question text?</span>
    <span class="toggle">+</span>
  </div>
  <div class="qa-a">
    Answer text. <strong>Bold key point</strong>.<br>
    <pre><code>kubectl example command</code></pre>
  </div>
</div>
```
