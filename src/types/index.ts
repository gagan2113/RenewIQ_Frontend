export interface ApiErrorDetails {
  code: string;
  details: Record<string, unknown> | null;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  error: ApiErrorDetails | null;
}

export interface CustomerRecord {
  id: string;
  il_customer_id: string | null;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string | null;
  phone: string;
  whatsapp_number: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  customer_segment: string;
  kyc_status: string;
  is_opted_out: boolean;
}

export interface CreateCustomerPayload {
  first_name: string;
  last_name: string;
  phone: string;
  email?: string;
  whatsapp_number?: string;
  city?: string;
  state?: string;
  pincode?: string;
  customer_segment?: string;
  preferred_language_id?: number;
}

export type UpdateCustomerPayload = Partial<
  Omit<CreateCustomerPayload, "preferred_language_id"> & { is_opted_out: boolean }
>;

export interface PolicyRecord {
  id: string;
  customer_id: string;
  product_id: number;
  il_policy_number: string;
  policy_prefix: string;
  risk_start_date: string;
  risk_end_date: string;
  issue_date?: string | null;
  expiry_date?: string | null;
  sum_insured: number;
  basic_premium: number;
  net_premium: number;
  gst_amount?: number | null;
  total_premium?: number | null;
  payment_mode: string;
  policy_status: string;
  renewal_count?: number;
  is_first_policy?: boolean;
  product_line?: string;
}

export interface CreatePolicyPayload {
  customer_id: string;
  product_id: number;
  branch_id: number;
  il_policy_number: string;
  policy_prefix: string;
  risk_start_date: string;
  risk_end_date: string;
  sum_insured: number;
  basic_premium: number;
  net_premium: number;
  issue_date?: string;
  payment_mode?: string;
  policy_status?: string;
}

export type UpdatePolicyPayload = Partial<
  Pick<PolicyRecord, "policy_status" | "risk_end_date" | "payment_mode" | "net_premium" | "sum_insured">
>;

export interface NotificationHistoryItem {
  id: string;
  policy_id: string;
  customer_id: string;
  channel_code: string;
  reminder_window: string;
  attempt_number: number;
  is_fallback: boolean;
  scheduled_at: string | null;
  sent_at: string | null;
  delivery_status: string;
  link_clicked: boolean;
  renewed_after_click: boolean;
  agent_notes: string | null;
}

export interface PendingRenewalItem {
  customer_id: string;
  customer_name: string;
  email: string | null;
  phone: string;
  policy_id: string;
  il_policy_number: string;
  product_line: string;
  expiry_date: string;
  days_until_expiry: number;
  total_premium: number | null;
  last_channel: string | null;
  last_notified_at: string | null;
  notification_count: number;
}

export interface AgentTriggerResult {
  policy_id: string;
  customer_id: string;
  status: "triggered" | "skipped";
  message: string;
}

export interface AgentStatusResult {
  policy_id: string;
  il_policy_number: string;
  policy_status: string;
  product_line: string;
  expiry_date: string;
  days_until_expiry: number;
  customer_id: string;
  customer_name: string;
  total_notifications_sent: number;
  last_channel: string | null;
  last_sent_at: string | null;
  last_delivery_status: string | null;
  link_clicked: boolean;
  is_renewed: boolean;
}

export interface HealthRootData {
  status: string;
  service: string;
}

export interface HealthCheckData {
  status: string;
  db: Record<string, unknown>;
  scheduler: Record<string, unknown>;
  openai: Record<string, unknown>;
}

// UI view models used by existing screens
export type ActivityStatus = "Renewed" | "Pending" | "No Response" | "Clicked";
export type CustomerStatus = "Active" | "Expiring" | "Renewed" | "Lapsed";

export interface DashboardStat {
  label: string;
  value: number;
  color: "warning" | "primary" | "success" | "destructive";
  change: string;
}

export interface RenewalRatePoint {
  week: string;
  rate: number;
}

export interface ChannelBreakdownItem {
  name: string;
  value: number;
  fill: string;
}

export interface ActivityItem {
  name: string;
  policy: string;
  expiry: string;
  channel: string;
  status: ActivityStatus;
}

export interface CustomerCardItem {
  id: string;
  policyId?: string;
  name: string;
  policy: string;
  type: string;
  expiry: string;
  daysLeft: number;
  channel: string;
  status: CustomerStatus;
}

export interface AnalyticsKPI {
  label: string;
  value: string;
  color: "primary" | "success" | "purple" | "warning" | "destructive";
}

export interface WeeklyAnalytic {
  week: string;
  sent: number;
  renewed: number;
}

export interface ChannelEngagement {
  day: string;
  whatsapp: number;
  sms: number;
  email: number;
  voice: number;
}

export interface TopCampaign {
  name: string;
  sent: number;
  renewed: number;
  rate: string;
}

export interface ChannelPerformance {
  channel: string;
  openRate?: string;
  clickRate?: string;
  contactRate?: string;
  interestedRate?: string;
  renewalRate: string;
  color: "success" | "warning" | "primary" | "purple";
}
