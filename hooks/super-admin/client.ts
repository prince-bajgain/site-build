import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createClient,
    updateClient,
    deleteClient,
    getClient,
} from "@/services/super-admin/client.api";
import { ClientCreatePayload } from "@/schema/super-admin/client.schema";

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
export const useGetClient = () => {
    return useQuery({
        queryKey: ["client"],
        queryFn: getClient,
        select: (res): ClientListItem[] => {
            const api = res?.data
            if (!api?.data) return []

            return api.data.map((item: any) => ({
                id: item.id,
                full_name: item.user?.full_name ?? item.full_name ?? item.name,
                phone_number: item.user?.phone_number ?? "",
                email: item.user?.email ?? "",
                location: item.location ?? "",
                frontend_domain: item.frontend_domain ?? "",
                name: item.name,
                planning: `${item.planning || item.template?.name}` || "N/A",
                plan: String(item.template?.id || ""),
                template: item.template,
                purchaseDate: item.created_at
                    ? item.created_at.split("T")[0]
                    : "",
                expiryDate: item.expire_date
                    ? item.expire_date.split("T")[0]
                    : "",
                expire_date: item.expire_date ?? "",
                amount: item.amount ?? "0",
                is_active: item.user?.is_active ?? false,
                status: item.is_active ? "active" : "inactive",
            }))
        }
    })
}

// CREATE CLIENT //
export const useCreateClient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ClientCreatePayload) =>
            createClient(payload),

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
            payload: Partial<ClientCreatePayload>;
        }) => updateClient(id, payload),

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