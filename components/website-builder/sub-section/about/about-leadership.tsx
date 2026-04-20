"use client"

import { useMemo,useEffect, useState, useRef } from "react"

import Pagination from "@/components/common/pagination"
import LeadershipAddModal from "@/components/website-builder/modals/about-modal/leadership-add"
import LeadershipTable from "../../builders/about-builder/leadership-table"
import { Members, INITIAL_MEMBERS } from "@/lib/website-builder/leadership"
type ModalMode = "add" | "view" | "edit"

interface AboutLeadershipSectionProps {
    openAddModalSignal?: number
}

export default function AboutLeadershipSection({
    openAddModalSignal,
}: AboutLeadershipSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [members, setMembers] = useState(INITIAL_MEMBERS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedMember, setSelectedMember] = useState<Members | null>(null)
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
                    ? { ...member, visibleOnSite: !member.visibleOnSite }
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
        guestName: string
        position: string
        guestPhoto?: string
    }) => {
        const newMember: Members = {
            id: String(members.length + 1),
            guestName: values.guestName,
            position: values.position,
            guestPhoto: values.guestPhoto,
            visibleOnSite: true,
        }

        setMembers((prev) => [newMember, ...prev])
    }

    const handleUpdateMembers = (
        id: string,
        values: { guestName: string; position: string; guestPhoto?: string }
    ) => {
        setMembers((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        guestName: values.guestName,
                        position: values.position,
                        guestPhoto: values.guestPhoto,
                    }
                    : item
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <LeadershipTable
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

            <LeadershipAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                leadership={selectedMember ? { ...selectedMember } : undefined}
                onAdd={handleAddMembers}
                onUpdate={handleUpdateMembers}
            />
        </>
    )
}