export type Staffs = {
    id: string
    Name: string
    email: string
    role: string
    permissions: boolean
}

const MEMBER_NAMES = [
    "Ava Thompson",
    "Benjamin Clarke",
    "Chloe Bennett",
    "Daniel Brooks",
    "Ella Morgan",
    "Farhan Ali",
    "Grace Patel",
    "Hannah Lee",
    "Isaac Turner",
    "Julia Ross",
]

const MEMBER_ROLES = [
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
    "Role",
]

const MEMBER_EMAIL = [
    "ava.thompson@example.com",
    "benjamin.clarke@example.com",
    "chloe.bennett@example.com",
    "daniel.brooks@example.com",
    "ella.morgan@example.com",
    "farhan.ali@example.com",
    "grace.patel@example.com",
    "hannah.lee@example.com",
    "isaac.turner@example.com",
    "julia.ross@example.com",
]

export const INITIAL_STAFF: Staffs[] = Array.from({ length: 60 }, (_, index) => {
    const nameIndex = index % MEMBER_NAMES.length
    const roleIndex = index % MEMBER_ROLES.length
    const emailIndex = index % MEMBER_EMAIL.length
    return {
        id: String(index + 1),
        Name: MEMBER_NAMES[nameIndex],
        role: MEMBER_ROLES[roleIndex],
        email: MEMBER_EMAIL[emailIndex],
        permissions: index % 4 !== 2,
    }
})