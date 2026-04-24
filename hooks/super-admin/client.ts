import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createClient,
    updateClient,
    deleteClient,
    getClient,
} from "@/services/super-admin/client.api";
import { ClientCreatePayload } from "@/schema/super-admin/client.schema";

export type ClientListItem = {
    id: number;
    name: string;
    plan: string;
    purchaseDate: string;
    expiryDate: string;
    amount: number;
    status: "Live" | "Expired";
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
                name: item.name,
                plan: item.template?.name ?? "N/A",
                purchaseDate: item.created_at,
                expiryDate: item.expire_date,
                amount: Number(item.amount ?? 0),
                status: item.is_active ? "Live" : "Expired",
            }))
        },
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