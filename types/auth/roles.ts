export enum UserRole {
  USER = "user",
  SUPER = "super",
  ADMIN = "admin",
  UNION = "union",
}

export type UserRoleType = `${UserRole}`;
