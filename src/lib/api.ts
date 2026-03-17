import type {
  AgentStatusResult,
  AgentTriggerResult,
  ApiEnvelope,
  CreateCustomerPayload,
  CreatePolicyPayload,
  CustomerRecord,
  HealthCheckData,
  HealthRootData,
  NotificationHistoryItem,
  PendingRenewalItem,
  PolicyRecord,
  UpdateCustomerPayload,
  UpdatePolicyPayload,
} from "@/types";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export class ApiClientError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(message: string, status: number, code?: string, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function buildQuery(query?: Record<string, string | number | boolean | undefined>) {
  if (!query) return "";
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      params.set(key, String(value));
    }
  });
  const q = params.toString();
  return q ? `?${q}` : "";
}

async function requestEnvelope<T>(
  path: string,
  options: RequestInit = {},
  query?: Record<string, string | number | boolean | undefined>,
): Promise<ApiEnvelope<T>> {
  const headers: HeadersInit = {
    ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
    ...options.headers,
  };
  const response = await fetch(`${API_BASE}${path}${buildQuery(query)}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    if (!response.ok) {
      throw new ApiClientError("Unexpected non-JSON error response", response.status);
    }
    throw new ApiClientError("Unexpected non-JSON success response", response.status);
  }

  const payload = (await response.json()) as ApiEnvelope<T>;

  if (!response.ok || !payload.success) {
    throw new ApiClientError(
      payload.message || `HTTP ${response.status}`,
      response.status,
      payload.error?.code,
      payload.error?.details,
    );
  }

  return payload;
}

async function requestEnvelopeData<T>(
  path: string,
  options: RequestInit = {},
  query?: Record<string, string | number | boolean | undefined>,
): Promise<T> {
  const payload = await requestEnvelope<T>(path, options, query);
  return payload.data;
}

async function requestWebhookNormalized<T>(
  path: string,
  options: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, options);
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const data = await response.json();
    if (!response.ok) {
      throw new ApiClientError(data?.message ?? `HTTP ${response.status}`, response.status, data?.error?.code, data?.error?.details);
    }
    return data as T;
  }

  const text = await response.text();
  if (!response.ok) {
    throw new ApiClientError(text || `HTTP ${response.status}`, response.status);
  }
  return { success: true, message: "Webhook processed", data: { raw: text }, error: null } as T;
}

const health = {
  root: (): Promise<HealthRootData> => requestEnvelopeData<HealthRootData>("/"),
  check: (): Promise<HealthCheckData> => requestEnvelopeData<HealthCheckData>("/health"),
};

const customers = {
  create: (payload: CreateCustomerPayload): Promise<CustomerRecord> =>
    requestEnvelopeData<CustomerRecord>("/customers/", { method: "POST", body: JSON.stringify(payload) }),
  list: (query?: { skip?: number; limit?: number; segment?: string; city?: string }): Promise<CustomerRecord[]> =>
    requestEnvelopeData<CustomerRecord[]>("/customers/", {}, query),
  getById: (customerId: string): Promise<CustomerRecord> => requestEnvelopeData<CustomerRecord>(`/customers/${customerId}`),
  update: (customerId: string, payload: UpdateCustomerPayload): Promise<CustomerRecord> =>
    requestEnvelopeData<CustomerRecord>(`/customers/${customerId}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (customerId: string): Promise<null> => requestEnvelopeData<null>(`/customers/${customerId}`, { method: "DELETE" }),
};

const policies = {
  create: (payload: CreatePolicyPayload): Promise<PolicyRecord> =>
    requestEnvelopeData<PolicyRecord>("/policies/", { method: "POST", body: JSON.stringify(payload) }),
  list: (query?: { status?: string; customer_id?: string; product_line?: string; expiring_within_days?: number }): Promise<PolicyRecord[]> =>
    requestEnvelopeData<PolicyRecord[]>("/policies/", {}, query),
  getById: (policyId: string): Promise<PolicyRecord> => requestEnvelopeData<PolicyRecord>(`/policies/${policyId}`),
  update: (policyId: string, payload: UpdatePolicyPayload): Promise<PolicyRecord> =>
    requestEnvelopeData<PolicyRecord>(`/policies/${policyId}`, { method: "PUT", body: JSON.stringify(payload) }),
  markRenewed: (policyId: string): Promise<PolicyRecord> =>
    requestEnvelopeData<PolicyRecord>(`/policies/${policyId}/mark-renewed`, { method: "PUT" }),
  cancel: (policyId: string): Promise<null> => requestEnvelopeData<null>(`/policies/${policyId}`, { method: "DELETE" }),
};

const notifications = {
  history: (customerId: string, limit = 50): Promise<NotificationHistoryItem[]> =>
    requestEnvelopeData<NotificationHistoryItem[]>(`/notifications/history/${customerId}`, {}, { limit }),
  pending: (query?: { within_days?: number; product_line?: string }): Promise<PendingRenewalItem[]> =>
    requestEnvelopeData<PendingRenewalItem[]>("/notifications/pending", {}, query),
};

const agent = {
  trigger: (policyId: string): Promise<AgentTriggerResult> =>
    requestEnvelopeData<AgentTriggerResult>(`/agent/trigger/${policyId}`, { method: "POST" }),
  status: (policyId: string): Promise<AgentStatusResult> =>
    requestEnvelopeData<AgentStatusResult>(`/agent/status/${policyId}`),
};

const webhooks = {
  sms: (formData: FormData, signature: string) =>
    requestWebhookNormalized<ApiEnvelope<{ provider?: string; channel?: string; intent?: string }>>("/webhooks/sms", {
      method: "POST",
      headers: { "X-Twilio-Signature": signature },
      body: formData,
    }),
  whatsapp: (formData: FormData, signature: string) =>
    requestWebhookNormalized<ApiEnvelope<{ provider?: string; channel?: string; intent?: string }>>("/webhooks/whatsapp", {
      method: "POST",
      headers: { "X-Twilio-Signature": signature },
      body: formData,
    }),
  email: (formData: FormData) =>
    requestWebhookNormalized<{ status: string; intent?: string; reason?: string }>("/webhooks/email", {
      method: "POST",
      body: formData,
    }),
  emailEvent: (events: unknown[], signature?: string, timestamp?: string) =>
    requestWebhookNormalized<{ status: string; events_processed?: number }>("/webhooks/email/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(signature ? { "X-Twilio-Email-Event-Webhook-Signature": signature } : {}),
        ...(timestamp ? { "X-Twilio-Email-Event-Webhook-Timestamp": timestamp } : {}),
      },
      body: JSON.stringify(events),
    }),
  callStatus: (formData: FormData, signature: string) =>
    requestWebhookNormalized<ApiEnvelope<{ provider?: string; channel?: string; callStatus?: string }>>("/webhooks/call-status", {
      method: "POST",
      headers: { "X-Twilio-Signature": signature },
      body: formData,
    }),
};

export const api = { health, customers, policies, notifications, agent, webhooks };
