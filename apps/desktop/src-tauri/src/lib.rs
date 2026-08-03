use flowos_core::{
    collect_snapshot, top_processes, ProcessInfo, ProcessSortBy, SystemSnapshot,
    TopProcessesOptions,
};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DashboardSnapshot {
    pub system: SystemSnapshot,
    pub processes: Vec<ProcessInfo>,
}

#[tauri::command]
fn get_dashboard_snapshot() -> DashboardSnapshot {
    DashboardSnapshot {
        system: collect_snapshot(),
        processes: top_processes(TopProcessesOptions {
            limit: 12,
            sort_by: ProcessSortBy::Memory,
        }),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_dashboard_snapshot])
        .run(tauri::generate_context!())
        .expect("error while running FlowOS");
}
