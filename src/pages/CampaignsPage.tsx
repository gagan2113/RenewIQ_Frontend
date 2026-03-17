import { AppLayout } from "@/components/AppLayout";
import { useCampaigns, useCancelPolicy, useCreateCampaign, useMarkPolicyRenewed, useTriggerAgent } from "@/hooks/useCampaigns";
import { useCustomers } from "@/hooks/useCustomers";
import type { CreatePolicyPayload } from "@/types";
import { Plus, Play, CheckCircle2, Ban } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

const initialForm: CreatePolicyPayload = {
  customer_id: "",
  product_id: 1,
  branch_id: 101,
  il_policy_number: "",
  policy_prefix: "MOTOR",
  risk_start_date: "",
  risk_end_date: "",
  sum_insured: 0,
  basic_premium: 0,
  net_premium: 0,
  payment_mode: "ANNUAL",
  policy_status: "ACTIVE",
};

export default function CampaignsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<CreatePolicyPayload>(initialForm);

  const policies = useCampaigns();
  const customers = useCustomers();
  const createPolicy = useCreateCampaign();
  const triggerAgent = useTriggerAgent();
  const markRenewed = useMarkPolicyRenewed();
  const cancelPolicy = useCancelPolicy();

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold">Campaigns</h1>
            <p className="text-sm text-muted-foreground">Policy workflows mapped to backend agent routes</p>
          </div>
          <button onClick={() => setShowCreate((v) => !v)} className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground">
            <Plus size={16} /> New Policy
          </button>
        </div>

        {showCreate && (
          <div className="rounded-xl border border-border bg-card p-4 grid sm:grid-cols-3 gap-3">
            <select value={form.customer_id} onChange={(e) => setForm((p) => ({ ...p, customer_id: e.target.value }))} className="h-10 px-3 rounded-lg bg-accent border border-border text-sm">
              <option value="">Select customer</option>
              {customers.data?.map((c) => (
                <option key={c.id} value={c.id}>{c.full_name}</option>
              ))}
            </select>
            <input value={form.il_policy_number} onChange={(e) => setForm((p) => ({ ...p, il_policy_number: e.target.value }))} placeholder="IL policy number" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input value={form.policy_prefix} onChange={(e) => setForm((p) => ({ ...p, policy_prefix: e.target.value }))} placeholder="Policy prefix" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />

            <input type="date" value={form.risk_start_date} onChange={(e) => setForm((p) => ({ ...p, risk_start_date: e.target.value }))} className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input type="date" value={form.risk_end_date} onChange={(e) => setForm((p) => ({ ...p, risk_end_date: e.target.value }))} className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <select value={form.policy_status} onChange={(e) => setForm((p) => ({ ...p, policy_status: e.target.value }))} className="h-10 px-3 rounded-lg bg-accent border border-border text-sm">
              <option>ACTIVE</option>
              <option>EXPIRING</option>
              <option>RENEWED</option>
              <option>CANCELLED</option>
            </select>

            <input type="number" value={form.sum_insured} onChange={(e) => setForm((p) => ({ ...p, sum_insured: Number(e.target.value) }))} placeholder="Sum insured" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input type="number" value={form.basic_premium} onChange={(e) => setForm((p) => ({ ...p, basic_premium: Number(e.target.value) }))} placeholder="Basic premium" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <input type="number" value={form.net_premium} onChange={(e) => setForm((p) => ({ ...p, net_premium: Number(e.target.value) }))} placeholder="Net premium" className="h-10 px-3 rounded-lg bg-accent border border-border text-sm" />

            <div className="sm:col-span-3 flex justify-end">
              <button
                onClick={() => createPolicy.mutate(form, {
                  onSuccess: () => {
                    toast.success("Policy created successfully");
                    setForm(initialForm);
                    setShowCreate(false);
                  },
                  onError: (e) => toast.error(e.message),
                })}
                disabled={createPolicy.isPending || !form.customer_id || !form.il_policy_number || !form.risk_start_date || !form.risk_end_date}
                className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
              >
                {createPolicy.isPending ? "Creating..." : "Create Policy"}
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {policies.isLoading && Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 rounded-xl border border-border bg-card animate-pulse" />)}
          {policies.data?.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{p.il_policy_number}</p>
                <p className="text-xs text-muted-foreground">{p.policy_prefix} · {p.policy_status} · {p.risk_end_date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => triggerAgent.mutate(p.id, { onSuccess: (res) => toast.success(res.message), onError: (e) => toast.error(e.message) })} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground" title="POST /agent/trigger/{policy_id}">
                  <Play size={12} /> Trigger
                </button>
                <button onClick={() => markRenewed.mutate(p.id, { onSuccess: () => toast.success("Policy marked renewed"), onError: (e) => toast.error(e.message) })} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-border" title="PUT /policies/{policy_id}/mark-renewed">
                  <CheckCircle2 size={12} /> Renewed
                </button>
                <button onClick={() => cancelPolicy.mutate(p.id, { onSuccess: () => toast.success("Policy cancelled"), onError: (e) => toast.error(e.message) })} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-destructive/40 text-destructive" title="DELETE /policies/{policy_id}">
                  <Ban size={12} /> Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
