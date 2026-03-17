import { AppLayout } from "@/components/AppLayout";
import { useCreateCustomer, useCustomerCards, useDeleteCustomer, useSendReminder } from "@/hooks/useCustomers";
import type { CustomerStatus } from "@/types";
import { Search, MessageCircle, Mail, Phone, Send, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

const statusColors: Record<CustomerStatus, string> = {
  Active: "bg-primary/15 text-primary",
  Expiring: "bg-warning/15 text-warning",
  Renewed: "bg-success/15 text-success",
  Lapsed: "bg-destructive/15 text-destructive",
};

const channelIcons: Record<string, typeof MessageCircle> = {
  WhatsApp: MessageCircle,
  SMS: Phone,
  Email: Mail,
  Voice: Phone,
};

const avatarColors = ["bg-primary", "bg-success", "bg-warning", "bg-purple", "bg-destructive"];

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ first_name: "", last_name: "", phone: "", email: "" });

  const { data: customers = [], isLoading } = useCustomerCards();
  const createCustomer = useCreateCustomer();
  const deleteCustomer = useDeleteCustomer();
  const sendReminder = useSendReminder();

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.policy.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
          <h1 className="font-heading text-2xl font-bold">Customers</h1>
          <p className="text-sm text-muted-foreground">Manage and track all your policy holders</p>
          </div>
          <button onClick={() => setShowCreate((v) => !v)} className="inline-flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-primary text-primary-foreground">
            <Plus size={14} /> Add Customer
          </button>
        </div>

        {showCreate && (
          <div className="rounded-xl border border-border bg-card p-4 grid sm:grid-cols-4 gap-3">
            <input value={createForm.first_name} onChange={(e) => setCreateForm((p) => ({ ...p, first_name: e.target.value }))} placeholder="First name" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input value={createForm.last_name} onChange={(e) => setCreateForm((p) => ({ ...p, last_name: e.target.value }))} placeholder="Last name" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input value={createForm.phone} onChange={(e) => setCreateForm((p) => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <div className="flex gap-2">
              <input value={createForm.email} onChange={(e) => setCreateForm((p) => ({ ...p, email: e.target.value }))} placeholder="Email (optional)" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm flex-1" />
              <button
                onClick={() => createCustomer.mutate(createForm, {
                  onSuccess: () => {
                    toast.success("Customer created successfully");
                    setCreateForm({ first_name: "", last_name: "", phone: "", email: "" });
                    setShowCreate(false);
                  },
                  onError: (e) => toast.error(e.message),
                })}
                disabled={createCustomer.isPending || !createForm.first_name || !createForm.last_name || !createForm.phone}
                className="px-3 rounded-lg bg-primary text-primary-foreground text-xs disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-card border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["All", "Active", "Expiring", "Renewed", "Lapsed"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  "px-3 py-2 text-xs font-medium rounded-lg border transition-colors",
                  statusFilter === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:bg-accent",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5 h-40 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((c, i) => {
              const ChannelIcon = channelIcons[c.channel] ?? MessageCircle;
              const initials = c.name
                .split(" ")
                .map((n) => n[0])
                .join("");
              return (
                <div key={c.policy} className="rounded-xl border border-border bg-card p-5 card-hover">
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0",
                        avatarColors[i % avatarColors.length],
                      )}
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate">{c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.policy} · {c.type}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-medium ml-auto shrink-0",
                        statusColors[c.status],
                      )}
                    >
                      {c.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>Expires: {c.expiry}</span>
                    <span
                      className={cn(
                        "font-medium",
                        c.daysLeft <= 7
                          ? "text-destructive"
                          : c.daysLeft <= 15
                            ? "text-warning"
                            : "text-muted-foreground",
                      )}
                    >
                      {c.daysLeft > 0
                        ? `${c.daysLeft} days left`
                        : c.daysLeft === 0
                          ? "Today!"
                          : "Expired"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <ChannelIcon size={14} />
                      <span>{c.channel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          if (c.policyId) {
                            sendReminder.mutate(c.policyId, {
                              onSuccess: (res) => toast.success(res.message),
                              onError: (e) => toast.error(e.message),
                            });
                          } else {
                            toast.error("No linked policy found for this customer.");
                          }
                        }}
                        disabled={sendReminder.isPending}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                      >
                        <Send size={12} />
                        Trigger Agent
                      </button>
                      <button
                        onClick={() => deleteCustomer.mutate(c.id, { onSuccess: () => toast.success("Customer deleted"), onError: (e) => toast.error(e.message) })}
                        disabled={deleteCustomer.isPending}
                        className="p-2 rounded-lg border border-border text-muted-foreground hover:text-destructive"
                        title="Delete customer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
