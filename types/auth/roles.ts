export enum UserRole {
  USER = "user",
  SUPER = "super",
  ADMIN = "admin",
  ORG = "org",
  UNION = "union",
}

export type UserRoleType = `${UserRole}`;
