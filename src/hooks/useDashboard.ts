import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ActivityItem, ChannelBreakdownItem, DashboardStat, RenewalRatePoint } from "@/types";

const CHANNEL_COLORS: Record<string, string> = {
  SMS: "#F5A623",
  WHATSAPP: "#0EC983",
  EMAIL: "#3B7BF6",
  VOICE: "#9B6EF3",
};

export function useDashboardStats() {
  return useQuery<DashboardStat[]>({
    queryKey: ["dashboard", "stats"],
    queryFn: async () => {
      const [pending, policies] = await Promise.all([
        api.notifications.pending({ within_days: 30 }),
        api.policies.list(),
      ]);
      const renewedCount = policies.filter((p) => p.policy_status === "RENEWED").length;
      const expiringSoon = pending.length;
      const remindersToday = pending.reduce((acc, p) => acc + p.notification_count, 0);
      const followUps = pending.filter((p) => p.last_channel && p.days_until_expiry <= 7).length;

      return [
        { label: "Policies Expiring Soon", value: expiringSoon, color: "warning", change: "+0%" },
        { label: "Reminders Sent", value: remindersToday, color: "primary", change: "+0%" },
        { label: "Renewals Completed", value: renewedCount, color: "success", change: "+0%" },
        { label: "Pending Follow-ups", value: followUps, color: "destructive", change: "+0%" },
      ];
    },
  });
}

export function useRenewalRate() {
  return useQuery<RenewalRatePoint[]>({
    queryKey: ["dashboard", "renewal-rate"],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: 30 });
      const buckets = [0, 0, 0, 0];
      pending.forEach((item) => {
        const idx = Math.min(3, Math.max(0, Math.floor(item.days_until_expiry / 8)));
        buckets[idx] += 1;
      });
      const total = pending.length || 1;
      return buckets.map((count, index) => ({ week: `W${index + 1}`, rate: Math.round((count / total) * 100) }));
    },
  });
}

export function useChannelBreakdown() {
  return useQuery<ChannelBreakdownItem[]>({
    queryKey: ["dashboard", "channel-breakdown"],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: 30 });
      const counts = new Map<string, number>();
      pending.forEach((item) => {
        const key = (item.last_channel || "SMS").toUpperCase();
        counts.set(key, (counts.get(key) ?? 0) + 1);
      });
      const total = pending.length || 1;
      return Array.from(counts.entries()).map(([name, value]) => ({
        name,
        value: Math.round((value / total) * 100),
        fill: CHANNEL_COLORS[name] ?? "#3B7BF6",
      }));
    },
  });
}

export function useRecentActivity() {
  return useQuery<ActivityItem[]>({
    queryKey: ["dashboard", "recent-activity"],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: 30 });
      return pending.slice(0, 10).map((item) => ({
        name: item.customer_name,
        policy: item.il_policy_number,
        expiry: item.expiry_date,
        channel: item.last_channel || "SMS",
        status:
          item.days_until_expiry <= 0
            ? "No Response"
            : item.notification_count > 0
              ? "Pending"
              : "Clicked",
      }));
    },
  });
}
