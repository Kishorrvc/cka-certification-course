# CNI, Logging & kubeconfig — Final Supplementary Lesson

User covered CNI basics (plugin role, Flannel vs Calico/NetworkPolicy support,
pod CIDR, /opt/cni/bin and /etc/cni/net.d locations), pod-to-pod networking
mechanics (veth pairs, VXLAN encapsulation), container logging
(stdout/stderr standard, /var/log/pods/, DaemonSet vs sidecar patterns),
kubectl logs full reference, and kubeconfig structure (clusters/users/contexts,
KUBECONFIG env var, merging files).

Key insights:
- Flannel = no NetworkPolicy support (silently ignored)
- Apps must write to stdout/stderr — not log files
- Node NetworkUnavailable=True = CNI broken
- Context = cluster + user + namespace bundle
- KUBECONFIG=file1:file2 merges files; --flatten to persist merge
- kubectl logs deployment/web = no pod name needed

## Course Complete
All 5 CKA exam domains fully covered across 14 lessons + Q&A reference.
Remaining practice: killer.sh simulator before exam day.
