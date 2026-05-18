"use client"

import { useMemo, useEffect, useState, useRef } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import LeadershipAddModal from "@/components/website-builder/modals/about-modal/leadership-add"
import LeadershipTable from "../../builders/about-builder/leadership-table"
import { Members } from "@/lib/website-builder/leadership"
import {
  getTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  type TeamMember,
} from "@/services/client/website-builder/teams.api"

type ModalMode = "add" | "view" | "edit"

interface AboutLeadershipSectionProps {
  openAddModalSignal?: number
}

let cachedTeamMembers: TeamMember[] | null = null

const mapTeamMemberToMembers = (teamMember: TeamMember): Members => ({
  id: String(teamMember.id),
  Name: teamMember.name,
  position: teamMember.position,
  Photo: teamMember.image ?? undefined,
  visibleOnSite: teamMember.is_visible,
})

export default function AboutLeadershipSection({
  openAddModalSignal,
}: AboutLeadershipSectionProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [members, setMembers] = useState<Members[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>("add")
  const [selectedMember, setSelectedMember] = useState<Members | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
  const itemsPerPage = 6

  const loadTeamMembers = async () => {
    if (cachedTeamMembers) {
      const mappedCachedMembers = cachedTeamMembers.map(mapTeamMemberToMembers)
      setMembers(mappedCachedMembers)
      setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(mappedCachedMembers.length / itemsPerPage))))
      setIsLoading(false)
      return
    }

    setIsLoading(true)

    try {
      const fetchedMembers = await getTeamMembers()
      const mappedMembers = fetchedMembers.map(mapTeamMemberToMembers)
      cachedTeamMembers = fetchedMembers
      setMembers(mappedMembers)
      setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(mappedMembers.length / itemsPerPage))))
    } catch (error) {
      console.error("Failed to load team members:", error)
      toast.error("Failed to load team members")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadTeamMembers()
  }, [])

  const totalPages = Math.max(1, Math.ceil(members.length / itemsPerPage))

  const paginatedMembers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return members.slice(start, start + itemsPerPage)
  }, [members, currentPage])

  const toggleVisibility = async (id: string) => {
    const currentMember = members.find((member) => member.id === id)
    if (!currentMember) return

    const nextVisibleOnSite = !currentMember.visibleOnSite

    setMembers((previous) =>
      previous.map((member) =>
        member.id === id ? { ...member, visibleOnSite: nextVisibleOnSite } : member
      )
    )
    cachedTeamMembers = cachedTeamMembers?.map((member) =>
      member.id === Number(id) ? { ...member, is_visible: nextVisibleOnSite } : member
    ) ?? null

    try {
      await updateTeamMember(Number(id), {
        is_visible: nextVisibleOnSite,
      })
      toast.success("Team member visibility updated")
    } catch (error) {
      console.error("Failed to update team member visibility:", error)
      setMembers((previous) =>
        previous.map((member) =>
          member.id === id ? { ...member, visibleOnSite: currentMember.visibleOnSite } : member
        )
      )
      toast.error("Failed to update team member visibility")
    }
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

  const handleViewDetails = async (id: string) => {
    try {
      const member = await getTeamMemberById(Number(id))
      setSelectedMember(mapTeamMemberToMembers(member))
      setModalMode("view")
      setModalOpen(true)
    } catch (error) {
      console.error("Failed to load team member details:", error)
      toast.error("Failed to load team member details")
    }
  }

  const handleEditDetails = async (id: string) => {
    try {
      const member = await getTeamMemberById(Number(id))
      setSelectedMember(mapTeamMemberToMembers(member))
      setModalMode("edit")
      setModalOpen(true)
    } catch (error) {
      console.error("Failed to load team member for editing:", error)
      toast.error("Failed to load team member details")
    }
  }

  const handleMoveToTrash = async (id: string) => {
    const previousMembers = members
    setMembers((currentMembers) => currentMembers.filter((member) => member.id !== id))
    cachedTeamMembers = cachedTeamMembers?.filter((member) => member.id !== Number(id)) ?? null

    try {
      await deleteTeamMember(Number(id))
      toast.success("Team member deleted successfully")
      setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil((previousMembers.length - 1) / itemsPerPage))))
    } catch (error) {
      console.error("Failed to delete team member:", error)
      setMembers(previousMembers)
      toast.error("Failed to delete team member")
    }
  }

  const handleAddMembers = async (values: {
    Name: string
    position: string
    Photo?: File | string
  }) => {
    setIsSaving(true)

    try {
      const createdMember = await createTeamMember({
        name: values.Name,
        position: values.position,
        image: values.Photo instanceof File ? values.Photo : undefined,
        is_visible: true,
      })

      const mappedMember = mapTeamMemberToMembers(createdMember)
      setMembers((previous) => [...previous, mappedMember])
      cachedTeamMembers = [...(cachedTeamMembers ?? []), createdMember]
      setCurrentPage(Math.max(1, Math.ceil((members.length + 1) / itemsPerPage)))
      toast.success("Team member created successfully")
      setModalOpen(false)
    } catch (error) {
      console.error("Failed to create team member:", error)
      toast.error("Failed to create team member")
      throw error
    } finally {
      setIsSaving(false)
    }
  }

  const handleUpdateMembers = async (
    id: string,
    values: { Name: string; position: string; Photo?: File | string }
  ) => {
    setIsSaving(true)

    try {
      const updatedMember = await updateTeamMember(Number(id), {
        name: values.Name,
        position: values.position,
        image: values.Photo instanceof File ? values.Photo : undefined,
      })

      const mappedMember = mapTeamMemberToMembers(updatedMember)
      setMembers((previous) =>
        previous.map((member) => (member.id === id ? mappedMember : member))
      )
      cachedTeamMembers = cachedTeamMembers?.map((member) =>
        member.id === Number(id) ? updatedMember : member
      ) ?? null
      toast.success("Team member updated successfully")
      setModalOpen(false)
    } catch (error) {
      console.error("Failed to update team member:", error)
      toast.error("Failed to update team member")
      throw error
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
        {isLoading ? (
          <div className="px-4 py-10 text-center text-sm text-muted-foreground">
            Loading team members...
          </div>
        ) : (
          <LeadershipTable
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

      <LeadershipAddModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        mode={modalMode}
        leadership={selectedMember ? { ...selectedMember } : undefined}
        onAdd={handleAddMembers}
        onUpdate={handleUpdateMembers}
        isSaving={isSaving}
      />
    </>
  )
}