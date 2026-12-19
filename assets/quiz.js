/**
 * CKA Course — Quiz Widget
 * Drop-in quiz component. No dependencies.
 *
 * Supports:
 *   - Multiple choice (radio)
 *   - Code blocks inside questions  (<pre class="quiz-code">)
 *   - Per-question explanations     (data-explanation="...")
 *   - Section scores
 *   - Reset button
 *
 * Usage:
 *   <div class="quiz" data-quiz="my-quiz">
 *     <div class="quiz-question" data-answer="b" data-explanation="Because...">
 *       <p>Question text?</p>
 *       <!-- optional code block -->
 *       <pre class="quiz-code">kubectl get pods -n kube-system</pre>
 *       <div class="quiz-options">
 *         <label><input type="radio" name="q1" value="a"> Option A</label>
 *         <label><input type="radio" name="q1" value="b"> Option B</label>
 *         <label><input type="radio" name="q1" value="c"> Option C</label>
 *         <label><input type="radio" name="q1" value="d"> Option D</label>
 *       </div>
 *       <div class="quiz-feedback"></div>
 *     </div>
 *   </div>
 *   <button class="quiz-btn" onclick="checkQuiz('my-quiz')">Check Answers</button>
 *   <button class="quiz-btn quiz-btn-reset" onclick="resetQuiz('my-quiz')"
 *           style="background:#6b7280;margin-left:.5rem">Reset</button>
 *   <div id="my-quiz-score"></div>
 */

function checkQuiz(quizId) {
  const quiz = document.querySelector(`[data-quiz="${quizId}"]`);
  if (!quiz) return;

  const questions = quiz.querySelectorAll('.quiz-question');
  let correct = 0;
  let answered = 0;

  questions.forEach((q) => {
    const answer      = q.dataset.answer;
    const name        = q.querySelector('input[type=radio]').name;
    const selected    = q.querySelector(`input[name="${name}"]:checked`);
    const feedback    = q.querySelector('.quiz-feedback');
    const explanation = q.dataset.explanation || '';

    feedback.classList.remove('correct', 'wrong');

    if (!selected) {
      feedback.className   = 'quiz-feedback wrong';
      feedback.innerHTML   = '⚠️ Please select an answer.';
      return;
    }

    answered++;

    // Mark selected label visually
    q.querySelectorAll('label').forEach(l => l.classList.remove('selected-correct','selected-wrong'));
    const selectedLabel = selected.closest('label');
    const correctInput  = q.querySelector(`input[value="${answer}"]`);
    const correctLabel  = correctInput?.closest('label');

    if (selected.value === answer) {
      correct++;
      if (selectedLabel) selectedLabel.classList.add('selected-correct');
      feedback.className = 'quiz-feedback correct';
      feedback.innerHTML = '✅ Correct!' + (explanation ? `<br><span style="font-weight:normal">${explanation}</span>` : '');
    } else {
      if (selectedLabel) selectedLabel.classList.add('selected-wrong');
      if (correctLabel)  correctLabel.classList.add('selected-correct');
      const correctText = correctLabel?.textContent?.trim() || answer;
      feedback.className = 'quiz-feedback wrong';
      feedback.innerHTML = `❌ Not quite — correct answer: <strong>${correctText}</strong>`
        + (explanation ? `<br><span style="font-weight:normal">${explanation}</span>` : '');
    }

    // Disable inputs after checking
    q.querySelectorAll('input[type=radio]').forEach(i => i.disabled = true);
  });

  const scoreEl = document.getElementById(`${quizId}-score`);
  if (scoreEl) {
    const total = questions.length;
    const pct   = Math.round((correct / total) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 66 ? '✅' : '📖';
    const msg   = pct === 100 ? 'Perfect score!' : pct >= 66 ? 'Passing — keep going!' : 'Review and retry.';
    scoreEl.innerHTML = `<span style="font-size:1.3rem">${emoji}</span> `
      + `<strong>${correct}/${total} (${pct}%)</strong> — ${msg}`;
    scoreEl.style.color = pct >= 66 ? 'var(--success)' : 'var(--danger)';
    scoreEl.style.marginTop = '1rem';
    scoreEl.style.display   = 'block';
  }
}

function resetQuiz(quizId) {
  const quiz = document.querySelector(`[data-quiz="${quizId}"]`);
  if (!quiz) return;

  quiz.querySelectorAll('input[type=radio]').forEach(i => {
    i.checked  = false;
    i.disabled = false;
  });
  quiz.querySelectorAll('label').forEach(l =>
    l.classList.remove('selected-correct', 'selected-wrong')
  );
  quiz.querySelectorAll('.quiz-feedback').forEach(f => {
    f.className   = 'quiz-feedback';
    f.innerHTML   = '';
  });

  const scoreEl = document.getElementById(`${quizId}-score`);
  if (scoreEl) { scoreEl.innerHTML = ''; scoreEl.style.display = 'none'; }
}
