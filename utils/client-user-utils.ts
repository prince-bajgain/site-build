import type { User } from "@/types/auth/user.types"

const normalize = (value: string | null | undefined) => value?.trim() || ""

const toTitleCase = (value: string) =>
  value
    .split(/[_-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ")

export const getClientDisplayName = (user: User | null) => {
  if (!user) return "Guest"

  const firstName = normalize(user.first_name)
  const lastName = normalize(user.last_name)

  if (firstName || lastName) {
    return [firstName, lastName].filter(Boolean).join(" ")
  }

  if (normalize(user.username)) return user.username
  if (normalize(user.email)) return user.email.split("@")[0]

  return "Guest"
}

export const getClientRoleLabel = (user: User | null) => {
  if (!user) return "Not signed in"

  const role = normalize(user.user_type)
  return role ? toTitleCase(role) : "Member"
}

export const getClientAvatarInitials = (user: User | null) => {
  const displayName = getClientDisplayName(user)

  if (displayName === "Guest") return "G"

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  return initials || displayName[0]?.toUpperCase() || "G"
}

export const getClientAvatarSrc = (user: User | null) => normalize(user?.profile_pic) || normalize(user?.avatar)