# etcd Backup & Restore

User progressed through full etcd backup/restore workflow — ETCDCTL_API=3,
finding cert paths from etcd pod, snapshot save/status/restore, updating
etcd.yaml manifest, and static pod auto-restart by kubelet.

Key insights:
- Always export ETCDCTL_API=3 before any etcdctl command
- Restore to NEW directory, then update --data-dir in etcd.yaml
- Both --data-dir flag AND hostPath.path in etcd.yaml must be updated
- kubelet auto-restarts etcd when manifest changes — no manual restart needed
- etcdctl needs 4 things: endpoint, cacert, cert, key

## Implications
- Lesson 8 (Cluster Upgrade) builds on static pod manifest knowledge
- Troubleshooting lesson should reference etcd health checks
