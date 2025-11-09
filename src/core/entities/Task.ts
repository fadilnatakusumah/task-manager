import { nanoid } from "nanoid";

export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  userId: string
}


export class TaskFactory {
  static create(input: {
    title: string;
    description?: string | null;
    status: TaskStatus;
  }): Task {
    return {
      id: nanoid(),
      userId: nanoid(),
      title: input.title,
      description: input.description ?? null,
      status: input.status,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }
}