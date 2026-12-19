# CKA Exam Cheat Sheet

Quick reference for the most important exam commands and facts.

## Context & Namespace — Do This First Every Task!

```bash
kubectl config use-context <cluster>          # switch cluster
kubectl config set-context --current --namespace=<ns>  # set default ns
alias k=kubectl && complete -F __start_kubectl k       # speed alias
```

## Golden Technique — Generate YAML Fast

```bash
# Pod
kubectl run nginx --image=nginx --port=80 --labels="app=web" \
  --dry-run=client -o yaml > pod.yaml

# Deployment
kubectl create deployment web --image=nginx --replicas=3 \
  --dry-run=client -o yaml > deploy.yaml

# Service
kubectl expose deployment web --port=80 --target-port=8080 \
  --type=NodePort --dry-run=client -o yaml > svc.yaml

# ConfigMap
kubectl create configmap app-cfg --from-literal=ENV=prod \
  --dry-run=client -o yaml > cm.yaml

# Secret
kubectl create secret generic db-secret --from-literal=password=abc \
  --dry-run=client -o yaml > secret.yaml

# Role
kubectl create role pod-reader --verb=get,list,watch \
  --resource=pods -n dev --dry-run=client -o yaml > role.yaml

# RoleBinding
kubectl create rolebinding dev-binding --role=pod-reader \
  --user=john -n dev --dry-run=client -o yaml > rb.yaml

# Ingress
kubectl create ingress app-ingress \
  --rule="myapp.com/api=api-svc:80" \
  --dry-run=client -o yaml > ingress.yaml
```

## Pod Failure Status Quick Reference

| Status | Cause | Fix |
|--------|-------|-----|
| Pending | No node (resources/taint/affinity/PVC) | describe pod → Events |
| ImagePullBackOff | Wrong image name/tag | fix image name |
| CrashLoopBackOff | App crashing | logs --previous |
| OOMKilled (137) | Memory limit exceeded | increase memory limit |
| Init:0/N | Init container waiting/failing | logs pod -c init-name |
| 0/1 Running | Readiness probe failing | describe pod → Events |

## Service Debugging Flow

```bash
kubectl get endpoints <svc>        # empty = selector mismatch!
kubectl describe svc <svc>         # check selector
kubectl get pods --show-labels     # check pod labels match
kubectl run test --image=busybox --rm -it --restart=Never \
  -- nslookup <svc>.<ns>.svc.cluster.local   # DNS test
kubectl run test --image=busybox --rm -it --restart=Never \
  -- wget -qO- http://<svc>:<port>           # HTTP test
```

## etcd Backup & Restore

```bash
export ETCDCTL_API=3

# Backup
etcdctl snapshot save /opt/etcd-backup.db \
  --endpoints=https://127.0.0.1:2379 \
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \
  --cert=/etc/kubernetes/pki/etcd/server.crt \
  --key=/etc/kubernetes/pki/etcd/server.key

# Verify
etcdctl snapshot status /opt/etcd-backup.db --write-out=table

# Restore
etcdctl snapshot restore /opt/etcd-backup.db \
  --data-dir=/var/lib/etcd-restore

# Update manifest
vi /etc/kubernetes/manifests/etcd.yaml
# change --data-dir and hostPath.path to /var/lib/etcd-restore
```

## Cluster Upgrade (kubeadm)

```bash
# Control plane
apt-mark unhold kubeadm && apt-get install -y kubeadm=1.29.0-00 && apt-mark hold kubeadm
kubeadm upgrade plan && kubeadm upgrade apply v1.29.0
kubectl drain controlplane --ignore-daemonsets --delete-emptydir-data
apt-mark unhold kubelet kubectl
apt-get install -y kubelet=1.29.0-00 kubectl=1.29.0-00
apt-mark hold kubelet kubectl
systemctl daemon-reload && systemctl restart kubelet
kubectl uncordon controlplane

# Worker (SSH in first)
apt-mark unhold kubeadm && apt-get install -y kubeadm=1.29.0-00 && apt-mark hold kubeadm
kubeadm upgrade node
apt-mark unhold kubelet kubectl
apt-get install -y kubelet=1.29.0-00 kubectl=1.29.0-00 && apt-mark hold kubelet kubectl
systemctl daemon-reload && systemctl restart kubelet
# back on control plane:
kubectl uncordon worker-1
```

## RBAC Quick Reference

```bash
# SA impersonation format
--as=system:serviceaccount:<namespace>:<sa-name>

# Check permissions
kubectl auth can-i list pods --as=john -n dev
kubectl auth can-i --list --as=john -n dev

# apiGroups cheat
"" = pods/services/secrets/configmaps/pv/pvc
"apps" = deployments/replicasets/statefulsets/daemonsets
"batch" = jobs/cronjobs
"networking.k8s.io" = ingresses/networkpolicies
"rbac.authorization.k8s.io" = roles/clusterroles/rolebindings
```

## Node Troubleshooting

```bash
kubectl get nodes
kubectl describe node <name>          # check Conditions
ssh <node>
  systemctl status kubelet
  systemctl restart kubelet && systemctl enable kubelet
  journalctl -u kubelet -n 50
  df -h                               # DiskPressure?
  crictl ps | grep apiserver          # when kubectl blind
  crictl rmi --prune                  # free disk
```

## Key Facts to Remember

- NodePort range: **30000–32767**
- PVC = namespace-scoped, PV = cluster-scoped
- Empty endpoints = selector mismatch
- Exit 137 = OOMKilled (memory limit)
- Static pod name = `name-nodename` (e.g. etcd-controlplane)
- Drain = cordon + evict; uncordon after upgrade
- One minor version at a time: 1.27→1.28→1.29
- `--dry-run=client` NOT `--dry-run=server` for offline use
- Toleration alone ≠ guaranteed placement (add nodeSelector too)
- Init containers: sequential, exit 0 required
- Liveness fail = restart; Readiness fail = removed from endpoints
