export enum UserRole {
  STAFF="staff",
  ADMIN = "admin",
  ORG = "org",
  BROKER = "broker",
}

export type UserRoleType = `${UserRole}`;
