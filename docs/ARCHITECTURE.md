# FlowOS Architecture

FlowOS — локальний desktop dashboard для безпечного спостереження за ресурсами ПК.

```mermaid
sequenceDiagram
    participant UI as React UI
    participant Tauri as Tauri (Rust)
    participant Core as flowos-core

    loop every 3s while window is active
        UI->>Tauri: get_dashboard_snapshot
        Tauri->>Core: collect system metrics and processes
        Core-->>Tauri: System + top processes
        Tauri-->>UI: DashboardSnapshot
    end
```

## Components

- `apps/desktop` — React + TypeScript interface, styled as a dark macOS-inspired dashboard.
- `apps/desktop/src-tauri` — Tauri bridge with a single read-only command, `get_dashboard_snapshot`.
- `crates/core` — Rust collection of CPU, memory, disk, uptime and top-process metrics via `sysinfo`.
- `packages/ui` — small shared UI component library.

## Security model

FlowOS is read-only: it does not terminate processes, execute shell commands, run Docker commands, or send metrics to an AI service. The Tauri content security policy permits only bundled application resources and Tauri IPC.
