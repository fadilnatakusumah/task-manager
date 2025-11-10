import { getCurrentUserSession } from "@/lib/auth";
import { Task, TaskStatus } from "@/src/core/entities/Task";
import { TaskRepository } from "@/src/core/ports/repositories-interface";
import { nanoid } from "nanoid";

export interface CreateTaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
}

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) { }

  async execute(input: CreateTaskInput): Promise<Task> {
    const user = await getCurrentUserSession();

    // Basic business rules (domain logic)
    if (!input.title || input.title.trim().length === 0) {
      throw new Error("Title is required");
    }

    // Domain decides default status
    const status = input.status ?? "todo";

    const id = nanoid();
    const now = new Date();

    // repository will generate id + createdAt
    return await this.taskRepository.create({
      id,
      userId: user!.id,
      title: input.title,
      description: input.description ?? null,
      status,
      createdAt: now,
      updatedAt: now,
    });
  }
}
