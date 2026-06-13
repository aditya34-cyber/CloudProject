import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const useTasks = (workspaceId: string, params: Record<string, unknown> = {}) =>
  useQuery({
    queryKey: ["tasks", workspaceId, params],
    queryFn: async () => (await api.get(`/workspaces/${workspaceId}/tasks`, { params })).data,
  });

export const useCreateTask = (workspaceId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Record<string, unknown>) =>
      (await api.post(`/workspaces/${workspaceId}/tasks`, payload)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", workspaceId] }),
  });
};
