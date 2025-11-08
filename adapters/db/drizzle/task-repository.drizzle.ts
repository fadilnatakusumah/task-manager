// src/adapters/db/drizzle/task-repository.drizzle.ts
import type { Task, TaskStatus } from "@/core/entities/Task";
import type { TaskRepository } from "@/core/ports/TaskRepository";
import { db } from "./client"; // your drizzle client
import { tasks } from "./schema"; // drizzle table defs
import { eq } from "drizzle-orm";

function rowToTask(row: Task): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    status: row.status,
    createdAt: new Date(row.createdAt),
    updatedAt: new Date(row.updatedAt),
  };
}

export class DrizzleTaskRepository implements TaskRepository {
  constructor(private readonly client = db) {}

  async create(task: Task): Promise<Task> {
    await this.client.insert(tasks).values({
      id: task.id,
      title: task.title,
      description: task.description ?? null,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    });
    return task;
  }

  async update(
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ): Promise<Task> {
    throw new Error("Method not implemented.");
  }

  async delete(id: string): Promise<Task> {
    throw new Error("Method not implemented.");
  }

  async findById(id: string): Promise<Task | null> {
    throw new Error("Method not implemented.");
  }
  async findAll(): Promise<Task[]> {
    throw new Error("Method not implemented.");
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    throw new Error("Method not implemented.");
  }

  // implement update, delete, etc...
}
