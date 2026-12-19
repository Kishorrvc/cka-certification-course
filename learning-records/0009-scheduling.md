# Scheduling — Taints, Affinity, Resources, Static Pods

User progressed through full scheduling model — resource requests/limits,
nodeSelector, node affinity (required vs preferred), taints & tolerations
(3 effects), nodeName manual scheduling, static pods, pod affinity/anti-affinity,
LimitRange and ResourceQuota.

Key insights:
- Toleration allows pod on tainted node — does NOT guarantee it goes there
  (combine with nodeSelector/affinity for guaranteed placement)
- NoExecute = strongest taint — evicts existing pods too
- Static pods: drop manifest in /etc/kubernetes/manifests/ — name gets node appended
- Cannot delete static pods with kubectl delete — must remove manifest file
- OOMKilled = memory limit exceeded (CPU excess = throttled, not killed)
- drain is safe for Deployments (recreated elsewhere), risky for Jobs
- --delete-emptydir-data = safety acknowledgement, not cause of deletion

## Implications
- Lesson 10 (ConfigMaps & Secrets) can skip basic volume concepts
- Troubleshooting lessons should include: pod Pending (taint/affinity mismatch),
  OOMKilled, resource quota exceeded
