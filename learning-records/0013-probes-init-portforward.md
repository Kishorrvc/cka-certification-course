# Probes, Init Containers & port-forward

User covered liveness/readiness/startup probes (3 types, 5 parameters,
difference in failure action), init containers (sequential, exit 0 required,
Init:0/N status), and kubectl port-forward (local:remote format, blocks terminal).

Key insights:
- Readiness failure = removed from endpoints (no restart)
- Liveness failure = container restarted
- startupProbe prevents liveness killing slow-starting apps
- Init containers run sequentially — all must succeed before main container
- Init:0/2 = waiting for init containers (not 0/2 ready)
- port-forward blocks terminal — use & to background
- kubectl replace --force = only way to update immutable pod fields
- successThreshold must be 1 for liveness/startup probes

## Implications
- Troubleshooting: pod READY=0/1 Running = readiness probe failing
- Troubleshooting: pod restarts with Unhealthy events = liveness probe failing
- Init:0/N = check init container logs with kubectl logs pod -c init-name
