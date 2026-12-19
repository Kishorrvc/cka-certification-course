# Pods, Deployments & ReplicaSets

User progressed through workload fundamentals — Pod lifecycle states, ReplicaSet
selector-label matching rule, Deployment rolling update + rollback flow, and other
workload types (DaemonSet, Job, CronJob).

Key insight retained: selector.matchLabels must exactly match template.metadata.labels —
common exam YAML trap. Also: Jobs require restartPolicy Never or OnFailure.

## Implications
- Lesson 4 (Services & Networking) can assume Deployment + label knowledge
- Reinforce label selectors in Services lesson — they use the same mechanism
- Troubleshooting lesson should use CrashLoopBackOff / ImagePullBackOff scenarios
