import { nanoid } from "nanoid";

export type TaskStatus = "todo" | "in_progress" | "done";

export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public description: string | null,
    public status: TaskStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) { }

  static create(input: {
    title: string;
    description?: string | null;
    status: TaskStatus;
  }) {
    return new Task(
      nanoid(),
      input.title,
      input.description ?? null,
      input.status,
      new Date(),
      new Date(),
    );
  }
}
export interface TaskRow {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  created_at: Date;
  updated_at: Date;
}
