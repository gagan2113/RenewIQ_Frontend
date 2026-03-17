import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { CreatePolicyPayload, UpdatePolicyPayload } from "@/types";

export function useCampaigns() {
  return useQuery({
    queryKey: ["policies"],
    queryFn: () => api.policies.list(),
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreatePolicyPayload) => api.policies.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "stats"] });
      queryClient.invalidateQueries({ queryKey: ["notifications", "pending"] });
    },
  });
}

export function useUpdateCampaignPolicy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ policyId, payload }: { policyId: string; payload: UpdatePolicyPayload }) =>
      api.policies.update(policyId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
  });
}

export function useMarkPolicyRenewed() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (policyId: string) => api.policies.markRenewed(policyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
      queryClient.invalidateQueries({ queryKey: ["notifications", "pending"] });
    },
  });
}

export function useCancelPolicy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (policyId: string) => api.policies.cancel(policyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
      queryClient.invalidateQueries({ queryKey: ["notifications", "pending"] });
    },
  });
}

export function useTriggerAgent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (policyId: string) => api.agent.trigger(policyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications", "pending"] });
    },
  });
}
