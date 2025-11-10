import { Task, TaskStatus } from "../entities/Task";
import { User } from "../entities/User";

export interface TaskRepository {
  create(task: Task): Promise<Task>;
  update(
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ): Promise<Task>;
  delete(id: string): Promise<Task>;
  findAll({ status, q }: { status?: TaskStatus, q?: string }): Promise<Task[]>;
}

export interface UserRepository {
  create({ email, password, name }: { email: string, password: string, name: string }): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
}
