"use client"

import { useMemo,useEffect, useState, useRef } from "react"

import { Plus } from "lucide-react"
import Pagination from "@/components/common/pagination"
import StaffAddModal from "@/components/client/staff/modal/staff-add"
import StaffTable from "./panel/staff-table"
import { Button } from "@/components/ui/button"
import { INITIAL_STAFF, Staffs } from "@/lib/client/staff.data"
type ModalMode = "add" | "view" | "edit"

interface StaffPanelprops {
    openAddModalSignal?: number
}

export default function StaffPanel({
    openAddModalSignal,
}: StaffPanelprops) {
    const [currentPage, setCurrentPage] = useState(1)
    const [members, setMembers] = useState(INITIAL_STAFF)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedMember, setSelectedMember] = useState<Staffs | null>(null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 6

    const totalPages = Math.max(1, Math.ceil(members.length / itemsPerPage))

    const paginatedMembers = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return members.slice(start, start + itemsPerPage)
    }, [members, currentPage])

    const toggleVisibility = (id: string) => {
        setMembers((prev) =>
            prev.map((member) =>
                member.id === id
                    ? { ...member, visibleOnSite: !member.permissions }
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

    const handleMoveToTrash = (id: string) => {
        setMembers((prev) => prev.filter((item) => item.id !== id))
    }

    const handleAddMembers = (values: {
        Name: string
        role: string
        email: string
    }) => {
        const newMember: Staffs = {
            id: String(members.length + 1),
            Name: values.Name,
            email: values.email,
            role: values.role,
            permissions: true,

        }

        setMembers((prev) => [newMember, ...prev])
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