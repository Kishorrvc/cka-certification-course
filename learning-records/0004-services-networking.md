# Services & Networking — Label selectors, DNS, Ingress, NetworkPolicy

User progressed through all Service types (ClusterIP/NodePort/LoadBalancer/ExternalName),
DNS resolution patterns, Ingress path/host routing, and NetworkPolicy ingress/egress rules.

Key insights:
- Empty endpoints = selector mismatch — primary Service debugging step
- NodePort range: 30000-32767
- NetworkPolicy: selecting a pod with no rules = deny all for that policy type
- Egress NetworkPolicy must explicitly allow UDP 53 to kube-system for DNS

## Implications
- Lesson 5 (RBAC) can reference Services as known concepts
- Troubleshooting lesson should include: endpoints empty, CoreDNS down, NetworkPolicy blocking scenarios
