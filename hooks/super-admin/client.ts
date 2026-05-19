import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createClient,
    deleteClient,
    getClient,
    updateCustomer,
} from "@/services/super-admin/client.api";
import { ClientCreatePayload, UpdateCustomerPayload } from "@/schema/super-admin/client.schema";

export type ClientListItem = {
    full_name: string;
    phone?: string;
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
                phone: item.user?.phone ?? "",
                address: item.user?.address ?? "",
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
export const useUpdateCustomer = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({
            id,
            payload,
        }: {
            id: number
            payload: UpdateCustomerPayload
        }) => {
            return await updateCustomer(id, payload)
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["client"],
                refetchType: "active", // ensures immediate refetch
            })
        },
    })
}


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