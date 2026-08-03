import { useQuery } from "@tanstack/react-query";
import { fetchDashboardSnapshot } from "@/lib/tauri";

export function useDashboardQuery() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboardSnapshot,
    refetchInterval: 3000,
    refetchIntervalInBackground: false,
  });
}
