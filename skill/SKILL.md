---
name: teach-cka
description: Teach the CKA (Certified Kubernetes Administrator) certification course using the pi teach skill framework. Delivers structured HTML lessons with interactive quizzes, a living Q&A reference, and learning records. Use when user wants to learn Kubernetes for CKA, study for the CKA exam, or continue a CKA course session.
---

# CKA Certification Course Skill

Delivers a full CKA exam preparation course using the `teach` skill framework.
Lessons are self-contained HTML files with interactive quizzes, real kubectl examples,
and exam-focused content. A living Q&A page captures every doubt raised.

## Course Structure

```
cka/
├── index.html                  ← course homepage
├── MISSION.md                  ← why user is learning CKA
├── RESOURCES.md                ← trusted sources
├── NOTES.md                    ← user preferences
├── _config.yml                 ← GitHub Pages
├── assets/
│   ├── style.css               ← shared Tufte-inspired stylesheet
│   └── quiz.js                 ← interactive quiz widget
├── lessons/
│   ├── 0001-*.html ... 0013-*.html   ← lessons
│   └── qa-reference.html       ← living Q&A reference
└── learning-records/
    └── 0001-*.md ... 0013-*.md
```

## Curriculum (13 Lessons + Q&A)

| # | Lesson | Domain | Weight |
|---|--------|--------|--------|
| 1 | Kubernetes Architecture | Cluster Arch | 25% |
| 2 | kubectl Basics | All | — |
| 3 | Pods, Deployments & ReplicaSets | Workloads | 15% |
| 4 | Services & Networking | Networking | 20% |
| 5 | RBAC | Cluster Arch | 25% |
| 6 | Storage — PV, PVC, StorageClass | Storage | 10% |
| 7 | etcd Backup & Restore | Cluster Arch | 25% |
| 8 | Cluster Upgrade with kubeadm | Cluster Arch | 25% |
| 9 | Scheduling — Taints, Affinity, Resources | Workloads | 15% |
| 10 | ConfigMaps & Secrets | Workloads | 15% |
| 11 | Troubleshooting — Application Failures | Troubleshooting | 30% |
| 12 | Troubleshooting — Node & Cluster Failures | Troubleshooting | 30% |
| 13 | Probes, Init Containers & port-forward | Workloads | 15% |
| Q&A | Living Q&A Reference | All | — |

## Workflows

### Starting a New CKA Course

1. Create a `cka/` directory in the workspace
2. Write `cka/MISSION.md` — ask user why they want CKA (career goal, exam date, prior K8s experience)
3. Write `cka/RESOURCES.md` — verify URLs with curl
4. Write `cka/NOTES.md` — capture preferences (web-based lessons, hands-on examples, exam-focused)
5. Create `cka/assets/style.css` and `cka/assets/quiz.js` from the shared asset templates
6. Create `cka/index.html` with course overview and exam domain weightings
7. Deliver **Lesson 1** immediately — open it in browser

### Delivering a Lesson

For each lesson:

1. Read relevant learning records to calibrate zone of proximal development
2. Write `cka/lessons/NNNN-name.html` following the lesson template below
3. Write `cka/learning-records/NNNN-name.md` capturing key insights
4. Update `cka/index.html` to mark lesson as Ready
5. Update `cka/lessons/qa-reference.html` with any new doubts from that session
6. Commit with `git commit --no-gpg-sign` (exam clusters use GPG — avoid gpg issues)
7. Open the lesson: `open cka/lessons/NNNN-name.html`

### Continuing a Session

1. Read all `learning-records/` to recall what was covered and key insights
2. Read `NOTES.md` for user preferences
3. Identify next lesson from `index.html` (first status-todo item)
4. Check Q&A for recent doubts — incorporate into lesson if relevant
5. Deliver next lesson

### Answering Doubts Mid-Lesson

- Answer crisply inline (chat)
- After lesson completes: add Q&A entry to `qa-reference.html`
- Use `<span class="lesson-tag">LN</span>` to tag which lesson it relates to

## Lesson Template

Every lesson follows this structure:

```html
<!-- Header with breadcrumb, title, meta (lesson #, time, domain+weight) -->
<!-- Progress bar (percentage = lesson# / total * 100) -->
<!-- Callout info: lesson goal -->
<!-- h2 sections: 8-12 sections of content -->
<!-- Pre blocks with real kubectl output examples -->
<!-- Tables for comparisons -->
<!-- Callout tip/warn/danger for exam tips -->
<!-- 3 Quiz sets: Concepts, Read the YAML/Command, Write the Command -->
<!-- Primary source links -->
<!-- nav: prev/next lesson -->
```

### Quiz Widget Usage

```html
<div class="quiz" data-quiz="unique-id">
  <div class="quiz-question" data-answer="b"
       data-explanation="Why b is correct">
    <p>1. Question text?</p>
    <!-- optional code block: -->
    <pre class="quiz-code">kubectl get pods -n kube-system</pre>
    <div class="quiz-options">
      <label><input type="radio" name="q1" value="a"> Option A</label>
      <label><input type="radio" name="q1" value="b"> Option B</label>
      <label><input type="radio" name="q1" value="c"> Option C</label>
      <label><input type="radio" name="q1" value="d"> Option D</label>
    </div>
    <div class="quiz-feedback"></div>
  </div>
</div>
<button class="quiz-btn" onclick="checkQuiz('unique-id')">Check Answers</button>
<button class="quiz-btn" onclick="resetQuiz('unique-id')"
        style="background:#6b7280;margin-left:.5rem">Reset</button>
<div id="unique-id-score"></div>
```

## Exam Content Principles

- **Always use `--dry-run=client -o yaml`** to generate YAML — reinforce in every lesson
- **kubectl imperative commands** wherever possible — exam is time-limited
- **Real command output** in examples — user knows what to expect
- **Exit codes**: 0=success, 1=error, 137=OOMKilled, 143=SIGTERM
- **Exam tips** in `callout-danger` or `callout-tip` blocks
- **Port ranges**: NodePort 30000-32767 — always mention
- **Context switching**: `kubectl config use-context` before every exam task
- **Namespace traps**: PVC is namespace-scoped, PV is cluster-scoped

## Key Teaching Insights (from learning records)

- Empty endpoints = selector mismatch — most common Service bug
- Toleration + nodeSelector = both needed for guaranteed GPU placement
- `--delete-emptydir-data` = safety acknowledgement, not cause of deletion
- rollout status Ctrl+C = stops watching only, not the rollout
- Static pods: cannot kubectl delete — must remove manifest file
- kubeadm upgrade: control plane first, workers one at a time
- etcd restore: new data-dir + update BOTH --data-dir flag AND hostPath in manifest
- Liveness failure = restart; Readiness failure = removed from endpoints
- Init containers: sequential, exit 0 required, Init:0/N status
- ConfigMap volume = auto-updates ~60s; env var = needs rollout restart

## GitHub Pages Setup

Add `_config.yml` to `cka/`:
```yaml
theme: minima
```

Enable in GitHub repo: Settings → Pages → branch: `cka-certification-course` / folder: `/cka`

## Git Workflow

```bash
# Create branch
git checkout -b cka-certification-course

# Commit each lesson (avoid GPG issues)
git add . && git commit --no-gpg-sign -m "feat: add Lesson N - ..."

# Push
git push -u origin cka-certification-course
```

## References

- See [EXAM-TIPS.md](EXAM-TIPS.md) for the full exam cheat sheet
- See [LESSON-ASSETS.md](LESSON-ASSETS.md) for the shared CSS and quiz.js source
