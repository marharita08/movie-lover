import type { ListStatus } from "@/const/list-status";

export interface ListResponse {
  id: string;
  name: string;
  totalItems: number;
  status: ListStatus;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}
