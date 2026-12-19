# Troubleshooting — Application Failures

User progressed through full application troubleshooting workflow —
golden flow (get→describe→logs→exec→events), all pod failure statuses,
Pending causes (resources/taint/affinity/PVC), CrashLoopBackOff diagnosis,
ImagePullBackOff fixes, Service/endpoint debugging, OOMKilled, ConfigMap issues.

Key insights:
- Empty endpoints = selector mismatch — always check this for Service issues
- kubectl logs --previous = essential for CrashLoopBackOff
- Exit code 137 = OOMKilled
- Toleration without nodeSelector = pod may not land on intended node
- Events section in describe pod = 90% of issues explained there
- kubectl top pods --sort-by=memory = find resource hogs

## Implications
- Lesson 12 covers node/cluster level failures
- Q&A should capture all troubleshooting patterns for quick revision
