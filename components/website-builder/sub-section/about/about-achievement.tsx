"use client"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getAboutUs, updateAboutUs } from "@/services/client/website-builder/about-us.api"

const toInputValue = (value?: number | null) => (value ?? 0).toString()
const toNumberValue = (value: string) => {
    const parsed = Number.parseInt(value, 10)
    return Number.isNaN(parsed) ? 0 : parsed
}

export default function AboutAchievementSection() {
    const [teamMemberCounts, setTeamMemberCounts] = useState("0")
    const [yearOfEstablishment, setYearOfEstablishment] = useState("0")
    const [happyGuestsCount, setHappyGuestsCount] = useState("0")
    const [awardsCount, setAwardsCount] = useState("0")
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
      let mounted = true

      const loadData = async () => {
        setIsLoading(true)
        try {
          const aboutUs = await getAboutUs()
          if (!mounted) return

          setTeamMemberCounts(toInputValue(aboutUs.team_member_counts))
          setYearOfEstablishment(toInputValue(aboutUs.year_of_establishment))
          setHappyGuestsCount(toInputValue(aboutUs.happy_guests_count))
          setAwardsCount(toInputValue(aboutUs.awards_count))
        } catch (error) {
          toast.error("Failed to load achievements")
        } finally {
          if (mounted) {
            setIsLoading(false)
          }
        }
      }

      void loadData()

      return () => {
        mounted = false
      }
    }, [])

    const handleSave = async () => {
      setIsSaving(true)
      try {
        const updated = await updateAboutUs({
          team_member_counts: toNumberValue(teamMemberCounts),
          year_of_establishment: toNumberValue(yearOfEstablishment),
          happy_guests_count: toNumberValue(happyGuestsCount),
          awards_count: toNumberValue(awardsCount),
        })

        setTeamMemberCounts(toInputValue(updated.team_member_counts))
        setYearOfEstablishment(toInputValue(updated.year_of_establishment))
        setHappyGuestsCount(toInputValue(updated.happy_guests_count))
        setAwardsCount(toInputValue(updated.awards_count))
        toast.success("Achievements updated successfully")
      } catch (error) {
        toast.error("Failed to update achievements")
      } finally {
        setIsSaving(false)
      }
    }

    if (isLoading) {
      return (
        <div className="p-5 text-sm text-muted-foreground">Loading achievements...</div>
      )
    }

    return(
       <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many members do you have?
            </label>
            <Input
              type="number"
              placeholder="Enter number of members"
              value={teamMemberCounts}
              onChange={(event) => setTeamMemberCounts(event.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              When was your hotel established?
            </label>
            <Input
              type="number"
              placeholder="Enter year of establishment"
              value={yearOfEstablishment}
              onChange={(event) => setYearOfEstablishment(event.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many happy guests have you served?
            </label>
            <Input
              type="number"
              placeholder="Enter number of happy guests"
              value={happyGuestsCount}
              onChange={(event) => setHappyGuestsCount(event.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many awards have you won?
            </label>
            <Input
              type="number"
              placeholder="Enter number of awards won"
              value={awardsCount}
              onChange={(event) => setAwardsCount(event.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              className="bg-secondary-4 text-white hover:bg-secondary-5"
              onClick={() => {
                void handleSave()
              }}
              disabled={isSaving}
            >
              {isSaving ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
    )
}