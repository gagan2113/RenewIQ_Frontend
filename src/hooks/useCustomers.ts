import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { CreateCustomerPayload, CustomerCardItem, UpdateCustomerPayload } from "@/types";

export function useCustomers() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: () => api.customers.list({ limit: 100 }),
  });
}

export function useCustomerCards() {
  return useQuery<CustomerCardItem[]>({
    queryKey: ["customers", "cards"],
    queryFn: async () => {
      const [customers, pending] = await Promise.all([
        api.customers.list({ limit: 100 }),
        api.notifications.pending({ within_days: 90 }),
      ]);

      const pendingByCustomer = new Map(pending.map((p) => [p.customer_id, p]));

      return customers.map((c) => {
        const p = pendingByCustomer.get(c.id);
        const daysLeft = p?.days_until_expiry ?? 999;
        const status = daysLeft < 0 ? "Lapsed" : daysLeft <= 15 ? "Expiring" : "Active";
        return {
          id: c.id,
          policyId: p?.policy_id,
          name: c.full_name,
          policy: p?.il_policy_number ?? "N/A",
          type: p?.product_line ?? "UNKNOWN",
          expiry: p?.expiry_date ?? "-",
          daysLeft,
          channel: p?.last_channel ?? "SMS",
          status,
        } as CustomerCardItem;
      });
    },
  });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCustomerPayload) => api.customers.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", "cards"] });
    },
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ customerId, payload }: { customerId: string; payload: UpdateCustomerPayload }) =>
      api.customers.update(customerId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", "cards"] });
    },
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (customerId: string) => api.customers.remove(customerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", "cards"] });
    },
  });
}

export function useSendReminder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (policyId: string) => api.agent.trigger(policyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard", "recent-activity"] });
      queryClient.invalidateQueries({ queryKey: ["notifications", "pending"] });
    },
  });
}
