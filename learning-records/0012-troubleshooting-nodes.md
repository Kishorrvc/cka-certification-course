# Troubleshooting — Node & Cluster Failures (FINAL LESSON)

User completed the full CKA course. Covered node troubleshooting (NotReady,
kubelet down, DiskPressure, NetworkUnavailable), control plane failures
(apiserver down, scheduler broken, etcd issues), certificate expiry,
CNI failures, and crictl usage when kubectl unavailable.

Key insights:
- API server down = kubectl blind → SSH + crictl
- Node NotReady = kubelet down → systemctl restart kubelet
- Pods all Pending + nodes Ready = scheduler broken
- journalctl -u kubelet = kubelet logs
- crictl ps/logs = container inspection without kubectl
- kubeadm certs renew all = fix certificate expiry
- crictl rmi --prune = free disk on DiskPressure

## Course Complete
All 5 CKA domains covered across 12 lessons + Q&A reference.
User is ready for exam practice on killer.sh.
