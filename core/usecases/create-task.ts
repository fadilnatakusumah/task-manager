import { TaskStatus, Task } from "@/core/entities/Task";
import { TaskRepository } from "@/core/ports/TaskRepository";

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<Task> {
    // Basic business rules (domain logic)
    if (!input.title || input.title.trim().length === 0) {
      throw new Error("Title is required");
    }

    // Domain decides default status
    const status = input.status ?? "todo";

    // repository will generate id + createdAt
    return await this.taskRepository.create({
      title: input.title,
      description: input.description,
      status,
    });
  }
}
