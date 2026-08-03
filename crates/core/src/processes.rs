use serde::{Deserialize, Serialize};
use sysinfo::{ProcessRefreshKind, RefreshKind, System};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProcessInfo {
    pub pid: u32,
    pub name: String,
    pub cpu_usage_percent: f32,
    pub memory_bytes: u64,
    pub disk_usage_bytes: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TopProcessesOptions {
    pub limit: usize,
    pub sort_by: ProcessSortBy,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ProcessSortBy {
    Memory,
    Cpu,
}

impl Default for TopProcessesOptions {
    fn default() -> Self {
        Self {
            limit: 10,
            sort_by: ProcessSortBy::Memory,
        }
    }
}

pub fn top_processes(options: TopProcessesOptions) -> Vec<ProcessInfo> {
    let mut system = System::new_with_specifics(
        RefreshKind::nothing().with_processes(ProcessRefreshKind::everything()),
    );
    system.refresh_processes(sysinfo::ProcessesToUpdate::All, true);

    let mut processes: Vec<ProcessInfo> = system
        .processes()
        .iter()
        .map(|(pid, process)| {
            let disk_usage = process.disk_usage();

            ProcessInfo {
                pid: pid.as_u32(),
                name: process.name().to_string_lossy().into_owned(),
                cpu_usage_percent: process.cpu_usage(),
                memory_bytes: process.memory(),
                disk_usage_bytes: disk_usage
                    .total_read_bytes
                    .saturating_add(disk_usage.total_written_bytes),
            }
        })
        .collect();

    match options.sort_by {
        ProcessSortBy::Memory => {
            processes.sort_by(|a, b| b.memory_bytes.cmp(&a.memory_bytes));
        }
        ProcessSortBy::Cpu => {
            processes.sort_by(|a, b| {
                b.cpu_usage_percent
                    .partial_cmp(&a.cpu_usage_percent)
                    .unwrap_or(std::cmp::Ordering::Equal)
            });
        }
    }

    processes.truncate(options.limit);
    processes
}

