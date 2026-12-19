# Storage — Volumes, PV, PVC, StorageClass

User progressed through full Kubernetes storage model — emptyDir, hostPath,
PV/PVC two-object pattern, access modes, reclaim policies, StorageClass dynamic
provisioning, and ConfigMap/Secret as volumes.

Key insights:
- PVC is namespace-scoped, PV is cluster-scoped — common exam trap
- PVC binds only when: accessMode + storageClassName + capacity all match
- emptyDir = shared between containers, dies with Pod
- Retain policy = data survives PVC deletion, admin must manually reclaim
- Two-step pattern always: define in spec.volumes, mount in volumeMounts

## Implications
- Lesson 7 (etcd) can reference PV/hostPath as known concepts
- Troubleshooting lesson should include: PVC stuck Pending, volume not mounted
