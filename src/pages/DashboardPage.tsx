import { AppLayout } from "@/components/AppLayout";
import {
  useDashboardStats,
  useRenewalRate,
  useChannelBreakdown,
  useRecentActivity,
} from "@/hooks/useDashboard";
import type { ActivityStatus } from "@/types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { cn } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

const statusColors: Record<ActivityStatus, string> = {
  Renewed: "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
  "No Response": "bg-destructive/15 text-destructive",
  Clicked: "bg-primary/15 text-primary",
};

const statColorMap: Record<string, string> = {
  warning: "bg-warning/10 text-warning border-warning/20",
  primary: "bg-primary/10 text-primary border-primary/20",
  success: "bg-success/10 text-success border-success/20",
  destructive: "bg-destructive/10 text-destructive border-destructive/20",
};

const chartTooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 8,
  fontSize: 12,
};

export default function DashboardPage() {
  const stats = useDashboardStats();
  const renewalRate = useRenewalRate();
  const channelBreakdown = useChannelBreakdown();
  const recentActivity = useRecentActivity();

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your renewal operations</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border p-5 h-24 animate-pulse bg-accent" />
              ))
            : stats.data?.map((stat) => (
                <div
                  key={stat.label}
                  className={cn("rounded-xl border p-5 card-hover", statColorMap[stat.color])}
                >
                  <p className="text-xs font-medium opacity-80 mb-1">{stat.label}</p>
                  <p className="text-2xl font-heading font-bold">{stat.value.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs">
                    <TrendingUp size={12} />
                    <span>{stat.change}</span>
                  </div>
                </div>
              ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading font-semibold mb-4">Renewal Rate This Month</h3>
            {renewalRate.isLoading ? (
              <div className="h-[250px] animate-pulse bg-accent rounded-lg" />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={renewalRate.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="#3B7BF6"
                    strokeWidth={2.5}
                    dot={{ fill: "#3B7BF6", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading font-semibold mb-4">Channel Breakdown</h3>
            {channelBreakdown.isLoading ? (
              <div className="h-[250px] animate-pulse bg-accent rounded-lg" />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={channelBreakdown.data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                    labelLine={false}
                  >
                    {channelBreakdown.data?.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Activity Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="font-heading font-semibold">Recent Activity</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Customer</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Policy #</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground hidden sm:table-cell">Expiry</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground hidden md:table-cell">Channel</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 text-xs font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.isLoading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <tr key={i} className="border-b border-border">
                        <td colSpan={6} className="p-4">
                          <div className="h-4 animate-pulse bg-accent rounded w-3/4" />
                        </td>
                      </tr>
                    ))
                  : recentActivity.data?.map((a) => (
                      <tr
                        key={a.policy}
                        className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
                      >
                        <td className="p-4 font-medium">{a.name}</td>
                        <td className="p-4 text-muted-foreground">{a.policy}</td>
                        <td className="p-4 text-muted-foreground hidden sm:table-cell">{a.expiry}</td>
                        <td className="p-4 text-muted-foreground hidden md:table-cell">{a.channel}</td>
                        <td className="p-4">
                          <span
                            className={cn(
                              "px-2.5 py-1 rounded-full text-xs font-medium",
                              statusColors[a.status],
                            )}
                          >
                            {a.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <button className="text-xs font-medium text-primary hover:underline">
                            Send Again
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
