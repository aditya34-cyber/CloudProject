// Types shared between apps/api and apps/web
export type Role = "ADMIN" | "MANAGER" | "MEMBER" | "GUEST";

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface TaskDTO {
  id: string;
  workspaceId: string;
  title: string;
  description?: string;
  status: "OPEN" | "IN_PROGRESS" | "REVIEW" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  assigneeId?: string;
  dueDate?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
