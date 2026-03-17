import { AppLayout } from "@/components/AppLayout";
import {
  useAnalyticsKPIs,
  useWeeklyAnalytics,
  useChannelEngagement,
  useTopCampaigns,
  useChannelPerformance,
} from "@/hooks/useAnalytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { useState } from "react";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary border-primary/20",
  success: "bg-success/10 text-success border-success/20",
  purple: "bg-purple/10 text-purple border-purple/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  destructive: "bg-destructive/10 text-destructive border-destructive/20",
};

const chartTooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 8,
  fontSize: 12,
};

export default function AnalyticsPage() {
  const [range, setRange] = useState("30");

  const kpis = useAnalyticsKPIs(range);
  const weekly = useWeeklyAnalytics(range);
  const engagement = useChannelEngagement(range);
  const topCampaigns = useTopCampaigns(range);
  const channelPerf = useChannelPerformance(range);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold">Analytics</h1>
            <p className="text-sm text-muted-foreground">Track performance across all channels</p>
          </div>
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>

        {/* KPIs */}
        <div className="grid sm:grid-cols-3 gap-4">
          {kpis.isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-5 h-24 animate-pulse bg-accent" />
              ))
            : kpis.data?.map((k) => (
                <div key={k.label} className={cn("rounded-xl border p-5 card-hover", colorMap[k.color])}>
                  <p className="text-xs font-medium opacity-80 mb-1">{k.label}</p>
                  <p className="text-3xl font-heading font-bold">{k.value}</p>
                </div>
              ))}
        </div>

        {/* Reminders vs Renewals Bar Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-heading font-semibold mb-4">Reminders Sent vs Renewals Completed</h3>
          {weekly.isLoading ? (
            <div className="h-[280px] animate-pulse bg-accent rounded-lg" />
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weekly.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="sent" fill="#3B7BF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="renewed" fill="#0EC983" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Channel Engagement + Top Campaigns */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading font-semibold mb-4">Channel Engagement Over Time</h3>
            {engagement.isLoading ? (
              <div className="h-[250px] animate-pulse bg-accent rounded-lg" />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={engagement.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend />
                  <Line type="monotone" dataKey="whatsapp" stroke="#0EC983" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="sms" stroke="#F5A623" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="email" stroke="#3B7BF6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="voice" stroke="#9B6EF3" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="p-5 border-b border-border">
              <h3 className="font-heading font-semibold">Top Performing Campaigns</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Campaign</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Sent</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Renewed</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Rate</th>
                </tr>
              </thead>
              <tbody>
                {topCampaigns.isLoading ? (
                  <tr>
                    <td colSpan={4} className="p-4">
                      <div className="h-4 animate-pulse bg-accent rounded w-3/4" />
                    </td>
                  </tr>
                ) : (
                  topCampaigns.data?.map((c) => (
                    <tr
                      key={c.name}
                      className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
                    >
                      <td className="p-4 font-medium">{c.name}</td>
                      <td className="p-4 text-muted-foreground">{c.sent.toLocaleString()}</td>
                      <td className="p-4 text-muted-foreground">{c.renewed.toLocaleString()}</td>
                      <td className="p-4 text-success font-medium">{c.rate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Channel Performance */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {channelPerf.isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-5 h-32 animate-pulse bg-accent" />
              ))
            : channelPerf.data?.map((ch) => (
                <div key={ch.channel} className={cn("rounded-xl border p-5 card-hover", colorMap[ch.color])}>
                  <h4 className="font-heading font-semibold mb-3">{ch.channel}</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="opacity-70">
                        {ch.channel === "Voice" ? "Contact Rate" : "Open Rate"}
                      </span>
                      <span className="font-bold">
                        {ch.channel === "Voice" ? ch.contactRate : ch.openRate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-70">
                        {ch.channel === "Voice" ? "Interested" : "Click Rate"}
                      </span>
                      <span className="font-bold">
                        {ch.channel === "Voice" ? ch.interestedRate : ch.clickRate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-70">Renewal Rate</span>
                      <span className="font-bold">{ch.renewalRate}</span>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </AppLayout>
  );
}
