# Cluster Upgrade with kubeadm

User progressed through full cluster upgrade workflow — strict upgrade order
(kubeadm → control plane → kubelet/kubectl → workers one at a time),
drain/cordon/uncordon mechanics, apt-mark hold/unhold, and
kubeadm upgrade apply vs kubeadm upgrade node distinction.

Key insights:
- Always upgrade kubeadm first, then control plane, then workers
- One minor version at a time only (1.27 → 1.28, not 1.27 → 1.29)
- kubeadm upgrade apply = control plane only
- kubeadm upgrade node = worker nodes only
- drain = cordon + evict; uncordon after upgrade
- systemctl daemon-reload required after kubelet package update

## Implications
- Lesson 9 (Troubleshooting) can reference drain/cordon patterns
- User now has all 5 exam domains covered — ready for troubleshooting focus
