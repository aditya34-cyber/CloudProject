export const ROLES = ["ADMIN", "MANAGER", "MEMBER", "GUEST"] as const;
export type Role = (typeof ROLES)[number];
