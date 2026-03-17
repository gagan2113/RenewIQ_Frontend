import { AppLayout } from "@/components/AppLayout";
import { api } from "@/lib/api";
import { useHealthCheck, useHealthRoot, useCallStatusWebhook, useEmailEventWebhook, useEmailWebhook, useSmsWebhook, useWhatsappWebhook } from "@/hooks/useSettings";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

export default function SettingsPage() {
  const root = useHealthRoot();
  const health = useHealthCheck();

  const sms = useSmsWebhook();
  const whatsapp = useWhatsappWebhook();
  const email = useEmailWebhook();
  const emailEvent = useEmailEventWebhook();
  const callStatus = useCallStatusWebhook();

  const [customerId, setCustomerId] = useState("");
  const [policyId, setPolicyId] = useState("");
  const [webhookSignature, setWebhookSignature] = useState("");
  const [lookupOutput, setLookupOutput] = useState("{}");

  const customerLookup = useMutation({ mutationFn: (id: string) => api.customers.getById(id) });
  const customerUpdate = useMutation({ mutationFn: (id: string) => api.customers.update(id, { city: "Updated via frontend" }) });
  const policyLookup = useMutation({ mutationFn: (id: string) => api.policies.getById(id) });
  const policyUpdate = useMutation({ mutationFn: (id: string) => api.policies.update(id, { policy_status: "EXPIRING" }) });
  const notificationHistory = useMutation({ mutationFn: (id: string) => api.notifications.history(id, 50) });
  const agentStatus = useMutation({ mutationFn: (id: string) => api.agent.status(id) });

  function showResult(result: unknown) {
    setLookupOutput(JSON.stringify(result, null, 2));
  }

  function handleWebhookResult(result: unknown) {
    showResult(result);
    toast.success("Webhook call completed");
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground">Backend route integration and diagnostics</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-card p-5 space-y-2">
            <h3 className="font-heading font-semibold">GET / and GET /health</h3>
            <p className="text-xs text-muted-foreground">Root status: {root.data?.status ?? "loading"}</p>
            <p className="text-xs text-muted-foreground">Health status: {health.data?.status ?? "loading"}</p>
            <pre className="text-xs whitespace-pre-wrap bg-accent p-3 rounded-lg">{JSON.stringify(health.data ?? {}, null, 2)}</pre>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <h3 className="font-heading font-semibold">Entity Lookup</h3>
            <input value={customerId} onChange={(e) => setCustomerId(e.target.value)} placeholder="Customer UUID" className="w-full h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <div className="flex gap-2">
              <button className="px-3 py-2 text-xs rounded-lg bg-primary text-primary-foreground" onClick={() => customerLookup.mutate(customerId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>GET /customers/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => customerUpdate.mutate(customerId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>PUT /customers/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-destructive/40 text-destructive" onClick={() => api.customers.remove(customerId).then(showResult).catch((e) => toast.error(e.message))}>DELETE /customers/{'{id}'}</button>
            </div>

            <input value={policyId} onChange={(e) => setPolicyId(e.target.value)} placeholder="Policy UUID" className="w-full h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
            <div className="flex flex-wrap gap-2">
              <button className="px-3 py-2 text-xs rounded-lg bg-primary text-primary-foreground" onClick={() => policyLookup.mutate(policyId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>GET /policies/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => policyUpdate.mutate(policyId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>PUT /policies/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => api.policies.markRenewed(policyId).then(showResult).catch((e) => toast.error(e.message))}>PUT /mark-renewed</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => agentStatus.mutate(policyId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>GET /agent/status/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => api.agent.trigger(policyId).then(showResult).catch((e) => toast.error(e.message))}>POST /agent/trigger/{'{id}'}</button>
              <button className="px-3 py-2 text-xs rounded-lg border border-destructive/40 text-destructive" onClick={() => api.policies.cancel(policyId).then(showResult).catch((e) => toast.error(e.message))}>DELETE /policies/{'{id}'}</button>
            </div>
            <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => notificationHistory.mutate(customerId, { onSuccess: showResult, onError: (e) => toast.error(e.message) })}>GET /notifications/history/{'{customer_id}'}</button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 space-y-3">
          <h3 className="font-heading font-semibold">Webhook Test Routes</h3>
          <input value={webhookSignature} onChange={(e) => setWebhookSignature(e.target.value)} placeholder="Signature header (Twilio/SendGrid when required)" className="w-full h-10 px-3 rounded-lg bg-accent border border-border text-sm" />
          <div className="flex flex-wrap gap-2">
            <button className="px-3 py-2 text-xs rounded-lg bg-primary text-primary-foreground" onClick={() => {
              const formData = new FormData();
              formData.append("From", "+919999999999");
              formData.append("Body", "renew now");
              sms.mutate({ formData, signature: webhookSignature }, { onSuccess: handleWebhookResult, onError: (e) => toast.error(e.message) });
            }}>POST /webhooks/sms</button>

            <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => {
              const formData = new FormData();
              formData.append("From", "whatsapp:+919999999999");
              formData.append("Body", "need info");
              whatsapp.mutate({ formData, signature: webhookSignature }, { onSuccess: handleWebhookResult, onError: (e) => toast.error(e.message) });
            }}>POST /webhooks/whatsapp</button>

            <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => {
              const formData = new FormData();
              formData.append("from", "user@example.com");
              formData.append("subject", "Renewal");
              formData.append("text", "I want to renew");
              email.mutate(formData, { onSuccess: handleWebhookResult, onError: (e) => toast.error(e.message) });
            }}>POST /webhooks/email</button>

            <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => {
              const events = [{ event: "click", email: "user@example.com", url: "https://rnwq.in/test" }];
              emailEvent.mutate({ events, signature: webhookSignature, timestamp: String(Date.now()) }, { onSuccess: handleWebhookResult, onError: (e) => toast.error(e.message) });
            }}>POST /webhooks/email/event</button>

            <button className="px-3 py-2 text-xs rounded-lg border border-border" onClick={() => {
              const formData = new FormData();
              formData.append("CallSid", "CA123456789");
              formData.append("CallStatus", "completed");
              callStatus.mutate({ formData, signature: webhookSignature }, { onSuccess: handleWebhookResult, onError: (e) => toast.error(e.message) });
            }}>POST /webhooks/call-status</button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-heading font-semibold mb-2">Response Output</h3>
          <pre className="text-xs whitespace-pre-wrap bg-accent p-3 rounded-lg min-h-[220px]">{lookupOutput}</pre>
        </div>
      </div>
    </AppLayout>
  );
}
