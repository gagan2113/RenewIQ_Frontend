import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AnalyticsKPI, ChannelEngagement, ChannelPerformance, TopCampaign, WeeklyAnalytic } from "@/types";

export function useAnalyticsKPIs(range: string) {
  return useQuery<AnalyticsKPI[]>({
    queryKey: ["analytics", "kpis", range],
    queryFn: async () => {
      const withinDays = Number(range);
      const [pending, policies] = await Promise.all([
        api.notifications.pending({ within_days: withinDays }),
        api.policies.list(),
      ]);
      const reminders = pending.reduce((sum, item) => sum + item.notification_count, 0);
      const renewed = policies.filter((p) => p.policy_status === "RENEWED").length;
      const openRate = reminders > 0
        ? `${Math.round((pending.filter((p) => (p.last_channel || "").length > 0).length / pending.length || 0) * 100)}%`
        : "0%";
      const conversion = policies.length > 0 ? `${((renewed / policies.length) * 100).toFixed(1)}%` : "0.0%";
      return [
        { label: "Total Reminders Sent", value: reminders.toLocaleString(), color: "primary" },
        { label: "Average Open Rate", value: openRate, color: "success" },
        { label: "Renewal Conversion", value: conversion, color: "purple" },
      ];
    },
  });
}

export function useWeeklyAnalytics(range: string) {
  return useQuery<WeeklyAnalytic[]>({
    queryKey: ["analytics", "weekly", range],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: Number(range) });
      const weeks: WeeklyAnalytic[] = [
        { week: "W1", sent: 0, renewed: 0 },
        { week: "W2", sent: 0, renewed: 0 },
        { week: "W3", sent: 0, renewed: 0 },
        { week: "W4", sent: 0, renewed: 0 },
      ];
      pending.forEach((item) => {
        const index = Math.min(3, Math.max(0, Math.floor(item.days_until_expiry / 8)));
        weeks[index].sent += item.notification_count;
        if (item.days_until_expiry <= 0) {
          weeks[index].renewed += 1;
        }
      });
      return weeks;
    },
  });
}

export function useChannelEngagement(range: string) {
  return useQuery<ChannelEngagement[]>({
    queryKey: ["analytics", "channel-engagement", range],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: Number(range) });
      const channels = { whatsapp: 0, sms: 0, email: 0, voice: 0 };
      pending.forEach((item) => {
        const ch = (item.last_channel || "SMS").toLowerCase();
        if (ch === "whatsapp") channels.whatsapp += 1;
        else if (ch === "email") channels.email += 1;
        else if (ch === "voice") channels.voice += 1;
        else channels.sms += 1;
      });
      return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => ({ day, ...channels }));
    },
  });
}

export function useTopCampaigns(range: string) {
  return useQuery<TopCampaign[]>({
    queryKey: ["analytics", "top-campaigns", range],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: Number(range) });
      return pending.slice(0, 5).map((item) => {
        const sent = Math.max(item.notification_count, 1);
        const renewed = item.days_until_expiry <= 0 ? 1 : 0;
        return {
          name: item.il_policy_number,
          sent,
          renewed,
          rate: `${((renewed / sent) * 100).toFixed(1)}%`,
        };
      });
    },
  });
}

export function useChannelPerformance(range: string) {
  return useQuery<ChannelPerformance[]>({
    queryKey: ["analytics", "channel-performance", range],
    queryFn: async () => {
      const pending = await api.notifications.pending({ within_days: Number(range) });
      const totals: Record<string, number> = { WhatsApp: 0, SMS: 0, Email: 0, Voice: 0 };
      pending.forEach((item) => {
        const key = (item.last_channel || "SMS").toUpperCase();
        if (key === "WHATSAPP") totals.WhatsApp += 1;
        else if (key === "EMAIL") totals.Email += 1;
        else if (key === "VOICE") totals.Voice += 1;
        else totals.SMS += 1;
      });
      const total = pending.length || 1;
      return [
        { channel: "WhatsApp", openRate: `${Math.round((totals.WhatsApp / total) * 100)}%`, clickRate: "-", renewalRate: "-", color: "success" },
        { channel: "SMS", openRate: `${Math.round((totals.SMS / total) * 100)}%`, clickRate: "-", renewalRate: "-", color: "warning" },
        { channel: "Email", openRate: `${Math.round((totals.Email / total) * 100)}%`, clickRate: "-", renewalRate: "-", color: "primary" },
        { channel: "Voice", contactRate: `${Math.round((totals.Voice / total) * 100)}%`, interestedRate: "-", renewalRate: "-", color: "purple" },
      ];
    },
  });
}
