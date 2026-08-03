import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@flowos/ui";
import { Activity } from "lucide-react";
import type { ProcessInfo } from "@/types/system";
import { formatBytes } from "@/lib/tauri";
import { useI18n } from "@/lib/i18n";

interface Props {
  processes: ProcessInfo[];
}

export function ProcessList({ processes }: Props) {
  const { t } = useI18n();
  return (
    <Card className="apple-card h-full animate-rise-delay">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base"><Activity className="h-4 w-4 text-primary" />{t("processes")}</CardTitle>
        <CardDescription>{t("readOnly")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {processes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("noProcesses")}</p>
        ) : (
          processes.map((process) => (
            <div
              key={process.pid}
              className="process-row flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{process.name}</p>
                <p className="text-xs text-muted-foreground">PID {process.pid}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{formatBytes(process.memory_bytes)}</Badge>
                <Badge variant="secondary">{process.cpu_usage_percent.toFixed(1)}% CPU</Badge>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
