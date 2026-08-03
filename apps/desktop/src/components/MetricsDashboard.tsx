import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, MetricBar } from "@flowos/ui";
import { Activity, Cpu, HardDrive, MemoryStick } from "lucide-react";
import type { DashboardSnapshot } from "@/types/system";
import { formatBytes, formatUptime } from "@/lib/tauri";
import { useI18n } from "@/lib/i18n";

interface Props {
  data: DashboardSnapshot;
}

export function MetricsDashboard({ data }: Props) {
  const { system } = data;
  const { t } = useI18n();
  const primaryDisk = system.disks[0];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 animate-rise">
      <Card className="apple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Cpu className="h-4 w-4 text-primary" />
              CPU
            </CardTitle>
            <Badge variant="secondary">{system.cpu_cores} cores</Badge>
          </div>
          <CardDescription className="line-clamp-1">{system.cpu_name}</CardDescription>
        </CardHeader>
        <CardContent>
          <MetricBar label={t("cpuLoad")} value={system.cpu_usage_percent} />
        </CardContent>
      </Card>

      <Card className="apple-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <MemoryStick className="h-4 w-4 text-primary" />
              RAM
            </CardTitle>
            <Badge variant="secondary">
              {formatBytes(system.memory_used_bytes)} / {formatBytes(system.memory_total_bytes)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <MetricBar label={t("usage")} value={system.memory_usage_percent} />
        </CardContent>
      </Card>

      <Card className="apple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <HardDrive className="h-4 w-4 text-primary" />
            {t("disk")}
          </CardTitle>
          <CardDescription>
            {primaryDisk
              ? `${primaryDisk.mount_point} · ${formatBytes(primaryDisk.available_bytes)} ${t("free")}`
              : t("noData")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MetricBar label={t("usage")} value={primaryDisk?.usage_percent ?? 0} />
        </CardContent>
      </Card>

      <Card className="apple-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="h-4 w-4 text-primary" />
            {t("system")}
          </CardTitle>
          <CardDescription>
            {system.os_name} {system.os_version}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t("host")}</span>
            <span>{system.hostname}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t("uptime")}</span>
            <span>{formatUptime(system.uptime_seconds)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
