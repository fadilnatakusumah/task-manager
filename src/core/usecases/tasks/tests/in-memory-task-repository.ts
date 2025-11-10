// This is a mock implementation of the TaskRepository Drizzle adapter
import { Task, TaskStatus } from "../../../entities/Task";
import { TaskRepository } from "../../../ports/repositories-interface";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];

  async create(task: Task) {
    this.tasks.push(task);
    return task;
  }

  async update(id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) {
    const idx = this.tasks.findIndex((t) => t.id === id);
    if (idx === -1) return Promise.reject(new Error("not found"));

    const updated = {
      ...this.tasks[idx],
      ...updates,
    };
    this.tasks[idx] = updated;
    return updated;
  }

  async delete(id: string) {
    const idx = this.tasks.findIndex((t) => t.id === id);
    if (idx === -1) return Promise.reject(new Error("not found"));

    const deleted = this.tasks[idx];
    this.tasks.splice(idx, 1);
    return deleted;
  }


  async findAll({ status, q } = {} as { status?: TaskStatus, q?: string }): Promise<Task[]> {
    if (status) return this.tasks.filter((t) => t.status === status);
    if (q) return this.tasks.filter((t) => t.title.toLowerCase().includes(q.toLocaleLowerCase()));
    return this.tasks;
  }
}
