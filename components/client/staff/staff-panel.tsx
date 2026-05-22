"use client"

import { useMemo, useEffect, useState, useRef, useCallback } from "react"
import { isAxiosError } from "axios"

import { Plus } from "lucide-react"
import { toast } from "sonner"
import Pagination from "@/components/common/pagination"
import StaffAddModal from "@/components/client/staff/modal/staff-add"
import StaffTable from "./panel/staff-table"
import { Button } from "@/components/ui/button"
import { createStaff, deleteStaff, getStaff } from "@/services/client/hotel-staff/hotel-staff.api"
import type { Staff } from "@/schema/super-admin/staff.schema"
import type { Staffs } from "@/lib/client/staff.data"
type ModalMode = "add" | "view" | "edit"

interface StaffPanelprops {
    openAddModalSignal?: number
}

export default function StaffPanel({
    openAddModalSignal,
}: StaffPanelprops) {
    const [currentPage, setCurrentPage] = useState(1)
    const [members, setMembers] = useState<Staffs[]>([])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedMember, setSelectedMember] = useState<Staffs | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 6

    const mapStaffToMember = useCallback((staff: Staff): Staffs => {
        return {
            id: String(staff.id),
            Name: staff.user.full_name,
            email: staff.user.email,
            role: staff.role,
            permissions: staff.user.is_active,
        }
    }, [])

    const getApiErrorMessage = useCallback((error: unknown, fallback: string) => {
        if (!isAxiosError(error)) {
            return fallback
        }

        const responseData = error.response?.data
        if (!responseData || typeof responseData !== "object") {
            return fallback
        }

        const message = (responseData as { message?: unknown }).message
        if (typeof message === "string" && message.trim()) {
            return message
        }

        const data = (responseData as { data?: unknown }).data
        if (data && typeof data === "object") {
            for (const value of Object.values(data as Record<string, unknown>)) {
                if (typeof value === "string" && value.trim()) {
                    return value
                }
                if (Array.isArray(value) && typeof value[0] === "string") {
                    return value[0]
                }
            }
        }

        return fallback
    }, [])

    const loadMembers = useCallback(async () => {
        setIsLoading(true)
        try {
            const data = await getStaff()
            setMembers(data.map(mapStaffToMember))
        } catch (error) {
            console.error("Failed to load staff:", error)
            toast.error(getApiErrorMessage(error, "Failed to load staff"))
        } finally {
            setIsLoading(false)
        }
    }, [getApiErrorMessage, mapStaffToMember])

    useEffect(() => {
        void loadMembers()
    }, [loadMembers])

    const totalPages = Math.max(1, Math.ceil(members.length / itemsPerPage))

    const paginatedMembers = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return members.slice(start, start + itemsPerPage)
    }, [members, currentPage])

    const toggleVisibility = (id: string) => {
        setMembers((prev) =>
            prev.map((member) =>
                member.id === id
                    ? { ...member, permissions: !member.permissions }
                    : member
            )
        )
    }

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedMember(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const handleViewDetails = (id: string) => {
        const member = members.find((item) => item.id === id)
        if (member) {
            setSelectedMember(member)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const member = members.find((item) => item.id === id)
        if (member) {
            setSelectedMember(member)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleMoveToTrash = async (id: string) => {
        setIsSaving(true)
        try {
            await deleteStaff(Number(id))
            setMembers((prev) => prev.filter((item) => item.id !== id))
            toast.success("Staff deleted successfully")
        } catch (error) {
            console.error("Failed to delete staff:", error)
            toast.error(getApiErrorMessage(error, "Failed to delete staff"))
        } finally {
            setIsSaving(false)
        }
    }

    const handleAddMembers = async (values: {
        Name: string
        role: string
        email: string
        password?: string
    }) => {
        if (!values.password) {
            toast.error("Password is required")
            return
        }

        setIsSaving(true)
        try {
            const response = await createStaff({
                full_name: values.Name,
                email: values.email,
                role: values.role.trim().toLowerCase(),
                password: values.password,
            })
            const newMember = mapStaffToMember(response.data)
            setMembers((prev) => [newMember, ...prev])
            toast.success("Staff created successfully")
        } catch (error) {
            console.error("Failed to create staff:", error)
            toast.error(getApiErrorMessage(error, "Failed to create staff"))
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateMembers = (
        id: string,
        values: { Name: string; role: string; email: string }
    ) => {
        setMembers((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        Name: values.Name,
                        role: values.role,
                        email: values.email,
                    }
                    : item
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-neutral-4">
                <div className="flex items-center justify-between border-b border-neutral-4 px-6 py-4">
                    <h2 className="text-lg font-medium text-neutral-8">Hotel Staff</h2>
                    <Button 
                        onClick={() => {
                            setModalMode("add")
                            setSelectedMember(null)
                            setModalOpen(true)
                        }}
                        className="h-10 rounded-md bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7"
                    >
                        <Plus className="mr-2 size-4" />
                        Invite New User
                    </Button>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center py-10 text-sm text-neutral-6">
                        Loading staff...
                    </div>
                ) : (
                    <StaffTable
                        values={paginatedMembers}
                        onToggleVisibility={toggleVisibility}
                        onViewDetails={handleViewDetails}
                        onEditDetails={handleEditDetails}
                        onMoveToTrash={handleMoveToTrash}
                    />
                )}

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <StaffAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                staff={selectedMember ?? undefined}
                onAdd={handleAddMembers}
                onUpdate={handleUpdateMembers}
                isSaving={isSaving}
            />
        </>
    )
}