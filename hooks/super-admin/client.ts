import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
    createClient,
    deleteClient,
    getClient,
    updateCustomer,
} from "@/services/super-admin/client.api"

import {
    ClientCreatePayload,
    UpdateCustomerPayload,
} from "@/schema/super-admin/client.schema"

export type ClientListItem = {
    id: number
    full_name: string
    phone: string
    email: string
    location: string
    address: string
    frontend_domain: string

    name: string
    plan: string
    template: any

    purchaseDate: string
    expiryDate: string
    expire_date: string

    amount: number
    status: "active" | "inactive"
    is_active: boolean
}

// GET CLIENT
export const useGetClient = () => {
    return useQuery({
        queryKey: ["client"],
        queryFn: getClient,

        select: (res): ClientListItem[] => {
            const list = res?.data?.data ?? []

            return list.map((item: any) => {
                const clientData = item || {}
                const userData = item.user || {}

                return {
                    id: clientData.id,

                    full_name:
                        userData.full_name ||
                        clientData.schema_name ||
                        "",

                    phone:
                        userData.phone_number ||
                        "",

                    email:
                        userData.email ||
                        "",

                    location: clientData.location || "",
                    address: clientData.address || "",

                    frontend_domain: clientData.frontend_domain || "",

                    name: clientData.schema_name || "",

                    plan: String(clientData.template?.id ?? ""),

                    template: clientData.template,

                    purchaseDate: clientData.created_at
                        ? clientData.created_at.split("T")[0]
                        : "",

                    expiryDate: clientData.expire_date
                        ? clientData.expire_date.split("T")[0]
                        : "",

                    amount: Number(clientData.amount || 0),

                    is_active: clientData.is_active ?? false,

                    status: clientData.is_active ? "active" : "inactive",
                }
            })
        },
    })
}

// CREATE CLIENT
export const useCreateClient = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: ClientCreatePayload) => createClient(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["client"] })
        },
    })
}

// UPDATE CLIENT
export const useUpdateCustomer = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: number
            payload: UpdateCustomerPayload
        }) => updateCustomer(id, payload),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["client"],
                refetchType: "active",
            })
        },
    })
}

// DELETE CLIENT
export const useDeleteClient = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: number) => deleteClient(id),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["client"] })
        },
    })
}