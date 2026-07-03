import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createClient,
  updateCustomer,
  deleteClient,
  getClient,
} from "@/services/super-admin/client.api";
import {
  ClientCreatePayload,
  UpdateCustomerPayload,
} from "@/schema/super-admin/client.schema";

export type ClientListItem = {
  full_name: string;
  phone_number?: string;
  email?: string;
  location?: string;
  address?: string;
  frontend_domain?: string;
  planning: string;
  template: any;
  created_at: any;
  expire_date: any;
  is_active: any;
  id: number;
  name: string;
  plan: string;
  purchaseDate: string;
  expiryDate: string;
  amount: number;
  status: "active" | "inactive";
};

//GET CLIENT
export const useGetClient = (
  page: number,
  filters?: {
    search?: string
    template?: string
    created_at?: string
    start_date?: string
    end_date?: string
  }
) => {
  return useQuery({
    queryKey: ["client", page, filters],
    queryFn: () => getClient(page, filters),
    select: (res) => {
      const api = res?.data
      return {
        data: (api?.data ?? []).map((item: any) => ({
          id: item.id,
          full_name: item.user?.full_name ?? item.full_name ?? item.name,
          phone_number: item.user?.phone ?? "",
          email: item.user?.email ?? "",
          location: item.user?.address ?? "",
          frontend_domain: item.frontend_domain ?? "",
          name: item.name,
          planning: `${item.planning || item.template?.name}` || "N/A",
          plan: String(item.template?.id || ""),
          template: item.template,
          purchaseDate: item.created_at ? item.created_at.split("T")[0] : "",
          expiryDate: item.expire_date ? item.expire_date.split("T")[0] : "",
          expire_date: item.expire_date ?? "",
          amount: item.amount ?? "0",
          is_active: item.user?.is_active ?? false,
          status: item.is_active ? "active" : "inactive",
        })),
        totalPages: api?.total_pages ?? 0,
        currentPage: api?.current_page ?? 1,
        count: api?.count ?? 0,
      }
    },
  })
}

// CREATE CLIENT //
export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ClientCreatePayload) => createClient(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};

// UPDATE CLIENT //
export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateCustomerPayload;
    }) => updateCustomer(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};

// DELETE CLIENT //
export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteClient(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};
