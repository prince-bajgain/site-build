"use client"

import { Input } from "@/components/ui/input"
type AboutAchievementSectionProps = {
  teamMemberCounts: string | null | undefined;
  yearOfEstablishment: string | null | undefined;
  happyGuestsCount: string | null | undefined;
  awardsCount: string | null | undefined;
  onTeamMemberCountsChange: (value: string) => void;
  onYearOfEstablishmentChange: (value: string) => void;
  onHappyGuestsCountChange: (value: string) => void;
  onAwardsCountChange: (value: string) => void;
}

export default function AboutAchievementSection({
  teamMemberCounts,
  yearOfEstablishment,
  happyGuestsCount,
  awardsCount,
  onTeamMemberCountsChange,
  onYearOfEstablishmentChange,
  onHappyGuestsCountChange,
  onAwardsCountChange,
}: AboutAchievementSectionProps) {
  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          How many members do you have?
        </label>
        <Input
          type="text"
          placeholder="Enter number of members"
          value={teamMemberCounts || ""}
          onChange={(event) => onTeamMemberCountsChange(event.target.value)}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          When was your hotel established?
        </label>
        <Input
          type="text"
          placeholder="Enter year of establishment"
          value={yearOfEstablishment || ""}
          onChange={(event) => onYearOfEstablishmentChange(event.target.value)}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          How many happy guests have you served?
        </label>
        <Input
          type="text"
          placeholder="Enter number of happy guests"
          value={happyGuestsCount || ""}
          onChange={(event) => onHappyGuestsCountChange(event.target.value)}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          How many awards have you won?
        </label>
        <Input
          type="text"
          placeholder="Enter number of awards won"
          value={awardsCount || ""}
          onChange={(event) => onAwardsCountChange(event.target.value)}
        />
      </div>
    </div>
  )
}