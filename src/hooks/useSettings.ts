import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ApiEnvelope } from "@/types";

export function useHealthRoot() {
  return useQuery({
    queryKey: ["health", "root"],
    queryFn: api.health.root,
  });
}

export function useHealthCheck() {
  return useQuery({
    queryKey: ["health", "check"],
    queryFn: api.health.check,
  });
}

export function useSmsWebhook() {
  return useMutation({
    mutationFn: ({ formData, signature }: { formData: FormData; signature: string }) => api.webhooks.sms(formData, signature),
  });
}

export function useWhatsappWebhook() {
  return useMutation({
    mutationFn: ({ formData, signature }: { formData: FormData; signature: string }) => api.webhooks.whatsapp(formData, signature),
  });
}

export function useEmailWebhook() {
  return useMutation({
    mutationFn: (formData: FormData) => api.webhooks.email(formData),
  });
}

export function useEmailEventWebhook() {
  return useMutation({
    mutationFn: ({ events, signature, timestamp }: { events: unknown[]; signature?: string; timestamp?: string }) =>
      api.webhooks.emailEvent(events, signature, timestamp),
  });
}

export function useCallStatusWebhook() {
  return useMutation({
    mutationFn: ({ formData, signature }: { formData: FormData; signature: string }) => api.webhooks.callStatus(formData, signature),
  });
}

export function usePingAll() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<ApiEnvelope<{ root: string; health: string }>> => {
      const [root, health] = await Promise.all([api.health.root(), api.health.check()]);
      return { success: true, message: "Health checks completed", data: { root: root.status, health: health.status }, error: null };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["health", "root"] });
      queryClient.invalidateQueries({ queryKey: ["health", "check"] });
    },
  });
}
