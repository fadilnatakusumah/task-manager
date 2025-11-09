// src/adapters/db/drizzle/task-repository.drizzle.ts
import type { Task, TaskRow, TaskStatus } from "@/src/core/entities/Task";
import type { TaskRepository } from "@/src/core/ports/TaskRepository";
import { db } from "./client"; // your drizzle client
import { tasks } from "./schema"; // drizzle table defs
import { desc, eq, ilike, or } from "drizzle-orm";
import { PgSelectBase, PgSelectQueryBuilder } from "drizzle-orm/pg-core";

function rowToTask(row: Task): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    status: row.status,
    createdAt:
      row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt),
    updatedAt:
      row.updatedAt instanceof Date ? row.updatedAt : new Date(row.updatedAt),
  };
}

export class DrizzleTaskRepository implements TaskRepository {
  constructor(private readonly client = db) { }

  async create(task: Task): Promise<Task> {
    const [creadedTask] = await this.client
      .insert(tasks)
      .values({
        id: task.id,
        title: task.title,
        description: task.description ?? null,
        status: task.status,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
      })
      .returning();

    return rowToTask(creadedTask as Task);
  }

  async update(
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>
  ): Promise<Task> {
    const newTask = {} as Task;
    if (updates.title) {
      newTask.title = updates.title;
    }
    if (updates.description) {
      newTask.description = updates.description;
    }
    if (updates.status) {
      newTask.status = updates.status as TaskStatus;
    }

    // always update updated_at
    newTask.updatedAt = new Date();

    const [updatedTask] = await this.client
      .update(tasks)
      .set(newTask)
      .where(eq(tasks.id, id))
      .returning();

    if (!updatedTask) {
      throw new Error("Task not found");
    }

    return rowToTask(updatedTask as Task);
  }

  async delete(id: string): Promise<Task> {
    const [deletedTask] = await this.client
      .delete(tasks)
      .where(eq(tasks.id, id))
      .returning();

    if (!deletedTask) {
      throw new Error("Task not found");
    }

    return rowToTask(deletedTask as Task);
  }

  async findById(id: string): Promise<Task | null> {
    const [task] = await this.client
      .select()
      .from(tasks)
      .where(eq(tasks.id, id))
      .limit(1);

    return task ? rowToTask(task as Task) : null;
  }
  async findAll({ status, q }: { status?: TaskStatus, q?: string }): Promise<Task[]> {
    const rowTasks = await this.client
      .select()
      .from(tasks).where(or(
        status ? eq(tasks.status, status) : undefined,
        q ? ilike(tasks.title, `%${q}%`) : undefined
      )).orderBy(desc(tasks.createdAt));

    return rowTasks.map((task) => rowToTask(task as Task));
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    const rowTasks = await this.client
      .select()
      .from(tasks)
      .where(eq(tasks.status, status));
    return rowTasks.map((task) => rowToTask(task as Task));
  }
}
