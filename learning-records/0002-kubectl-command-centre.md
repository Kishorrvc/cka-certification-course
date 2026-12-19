# kubectl as the exam command centre

User understands that kubectl is the single tool for all CKA exam tasks.
Key insight: --dry-run=client -o yaml is the core exam speed technique — generate YAML
imperatively, edit, apply. Never write YAML from scratch under exam time pressure.

## Implications
- Next lesson (Pods & Deployments) can skip basic kubectl intro — go straight to YAML structure
- Reinforce --dry-run technique in every future lesson
- Troubleshooting lessons should assume comfort with: logs, describe, exec, events
