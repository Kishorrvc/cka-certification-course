# ConfigMaps & Secrets — Creation, Env Vars, Volumes

User progressed through ConfigMap/Secret creation (literals, files, YAML),
all injection patterns (envFrom, env.valueFrom, volumes), secret types,
base64 decode, auto-update behaviour, and when to use env vs volume.

Key insights:
- Secrets are base64 encoded NOT encrypted (CKA doesn't test encryption)
- envFrom = all keys at once; env.valueFrom = specific key with custom name
- Volume mount auto-updates in ~60s; env vars need pod restart
- items.key + items.path = mount specific key with custom filename
- ConfigMap key = filename when mounted as volume
- kubectl rollout restart = force pod to pick up new env var values

## Implications
- Troubleshooting lessons can reference ConfigMap/Secret injection failures
- Common exam trap: pod fails because ConfigMap/Secret doesn't exist yet
