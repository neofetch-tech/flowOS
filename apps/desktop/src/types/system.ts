export interface DiskInfo {
  name: string;
  mount_point: string;
  total_bytes: number;
  available_bytes: number;
  usage_percent: number;
}

export interface SystemSnapshot {
  cpu_usage_percent: number;
  cpu_name: string;
  cpu_cores: number;
  memory_total_bytes: number;
  memory_used_bytes: number;
  memory_usage_percent: number;
  swap_total_bytes: number;
  swap_used_bytes: number;
  disks: DiskInfo[];
  uptime_seconds: number;
  os_name: string;
  os_version: string;
  hostname: string;
}

export interface ProcessInfo {
  pid: number;
  name: string;
  cpu_usage_percent: number;
  memory_bytes: number;
  disk_usage_bytes: number;
}

export interface DashboardSnapshot {
  system: SystemSnapshot;
  processes: ProcessInfo[];
}
