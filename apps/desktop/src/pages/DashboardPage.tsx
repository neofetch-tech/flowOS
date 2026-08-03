import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@flowos/ui";
import { Clock3, MonitorCog, RefreshCw, Settings2 } from "lucide-react";
import { useState } from "react";
import { MetricsDashboard } from "@/components/MetricsDashboard";
import { ProcessList } from "@/components/ProcessList";
import { useDashboardQuery } from "@/hooks/useFlowOS";
import { formatUptime } from "@/lib/tauri";
import { useI18n, type Language } from "@/lib/i18n";

export default function DashboardPage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { data, isLoading, isError, error, isFetching, refetch, dataUpdatedAt } = useDashboardQuery();
  const { language, setLanguage, t } = useI18n();

  return (
    <div className="app-shell min-h-screen">
      <header className="sticky top-0 z-10 border-b border-white/[0.07] bg-background/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-3">
            <FlowOSMark />
            <div>
              <h1 className="text-[17px] font-semibold tracking-tight">FlowOS</h1>
              <p className="text-xs text-muted-foreground">{t("tagline")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="hidden border-emerald-400/20 bg-emerald-400/10 text-emerald-300 sm:inline-flex">{t("live")}</Badge>
            <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value as Language)} className="language-select hidden sm:block">
              <option value="uk">UA</option><option value="en">EN</option><option value="de">DE</option><option value="ja">日本語</option>
            </select>
            <Button variant="ghost" size="sm" aria-label={t("refresh")} title={t("refresh")} onClick={() => void refetch()} disabled={isFetching}>
              <RefreshCw className={isFetching ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            </Button>
            <Button variant="ghost" size="sm" aria-label={t("settings")} title={t("settings")} onClick={() => setSettingsOpen((value) => !value)}>
              <Settings2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-5 py-7 sm:px-7">
        {settingsOpen ? (
          <Card className="apple-card animate-rise border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MonitorCog className="h-4 w-4 text-primary" /> {t("about")}</CardTitle>
              <CardDescription>{t("aboutDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{t("aboutText")}</CardContent>
          </Card>
        ) : null}

        {isLoading ? <LoadingState label={t("loading")} /> : null}
        {isError ? <ErrorState label={t("error")} message={(error as Error).message} retry={t("retry")} onRetry={() => void refetch()} /> : null}
        {data ? (
          <>
            <section className="animate-rise flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1 text-sm font-medium text-primary">{t("overview")}</p>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("greeting")}, {data.system.hostname}</h2>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" /> {t("running")} {formatUptime(data.system.uptime_seconds)} · {t("updated")} {new Date(dataUpdatedAt).toLocaleTimeString(language)}</p>
            </section>
            <MetricsDashboard data={data} />
            <div className="grid gap-5 xl:grid-cols-3">
              <div className="xl:col-span-2"><ProcessList processes={data.processes} /></div>
              <SystemNote />
            </div>
          </>
        ) : null}
      </main>
    </div>
  );
}

function SystemNote() {
  const { t } = useI18n();
  return (
    <Card className="apple-card animate-rise-delay h-full">
      <CardHeader>
        <CardTitle className="text-base">{t("privacy")}</CardTitle>
        <CardDescription>{t("privacyDescription")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <p>{t("privacyMetrics")}</p>
        <p>{t("privacyProcesses")}</p>
      </CardContent>
    </Card>
  );
}

function FlowOSMark() { return <div className="flowos-mark" aria-hidden="true"><span /><span /><span /></div>; }
function LoadingState({ label }: { label: string }) { return <Card className="animate-rise"><CardContent className="py-16 text-center text-sm text-muted-foreground">{label}</CardContent></Card>; }
function ErrorState({ label, message, retry, onRetry }: { label: string; message: string; retry: string; onRetry: () => void }) { return <Card className="border-destructive/40"><CardContent className="flex flex-col items-center gap-3 py-12 text-center"><p className="text-sm">{label}: {message}</p><Button variant="outline" size="sm" onClick={onRetry}>{retry}</Button></CardContent></Card>; }
