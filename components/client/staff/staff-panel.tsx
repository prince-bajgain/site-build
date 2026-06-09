"use client"

import { useMemo, useEffect, useState, useRef } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Plus } from "lucide-react"
import Pagination from "@/components/common/pagination"
import StaffAddModal from "@/components/client/staff/modal/staff-add"
import StaffTable from "./panel/staff-table"
import { Button } from "@/components/ui/button"
import { ApiStaff, CreateStaffPayload } from "@/types/client/staff/staff.types"
import { getStaffList, createStaff, deleteStaff } from "@/services/client/staff/staff.api"
import { toast } from "sonner"

type ModalMode = "add" | "view" | "edit"

interface StaffPanelprops {
    openAddModalSignal?: number
}

export default function StaffPanel({
    openAddModalSignal,
}: StaffPanelprops) {
    const queryClient = useQueryClient()
    const [currentPage, setCurrentPage] = useState(1)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedMember, setSelectedMember] = useState<ApiStaff | null>(null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    
    const { data: members = [], isLoading } = useQuery({
        queryKey: ["client", "staff", "list"],
        queryFn: getStaffList,
    })
    const itemsPerPage = 6

    const totalPages = Math.max(1, Math.ceil(members.length / itemsPerPage))

    const paginatedMembers = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return members.slice(start, start + itemsPerPage)
    }, [members, currentPage])

    const toggleVisibility = (id: number) => {
        // Toggle user visibility/permissions placeholder (can add API later if needed)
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

    const handleViewDetails = (id: number) => {
        const member = members.find((item) => item.id === id)
        if (member) {
            setSelectedMember(member)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: number) => {
        const member = members.find((item) => item.id === id)
        if (member) {
            setSelectedMember(member)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const deleteMutation = useMutation({
        mutationFn: deleteStaff,
        onSuccess: () => {
            toast.success("Staff deleted successfully")
            queryClient.invalidateQueries({ queryKey: ["client", "staff", "list"] })
        },
        onError: () => {
            toast.error("Failed to delete staff")
        }
    })

    const handleMoveToTrash = (id: number) => {
        deleteMutation.mutate(id)
    }

    const addMutation = useMutation({
        mutationFn: createStaff,
        onSuccess: () => {
            toast.success("Staff created successfully")
            queryClient.invalidateQueries({ queryKey: ["client", "staff", "list"] })
        },
        onError: () => {
            toast.error("Failed to create staff")
        }
    })

    const handleAddMembers = (values: CreateStaffPayload) => {
        addMutation.mutate(values)
    }

    const handleUpdateMembers = (
        id: number,
        values: CreateStaffPayload
    ) => {
        // Update functionality placeholder (user request didn't include endpoint for PUT/PATCH)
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

                <StaffTable
                    values={paginatedMembers}
                    onToggleVisibility={toggleVisibility}
                    onViewDetails={handleViewDetails}
                    onEditDetails={handleEditDetails}
                    onMoveToTrash={handleMoveToTrash}
                />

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
            />
        </>
    )
}