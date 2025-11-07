import { Task, TaskStatus } from "../entities/Task";

export interface TaskRepository {
  create(task: Omit<Task, "id" | "createdAt">): Promise<Task>;
  update(
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ): Promise<Task>;
  delete(id: string): Promise<Task>;
  findById(id: string): Promise<Task | null>;
  findAll(): Promise<Task[]>;
  findByStatus(status: TaskStatus): Promise<Task[]>;
}
