import { Task } from "../../entities/Task";
import { TaskRepository } from "../../ports/repositories-interface";

interface UpdateTaskInput {
  id: string;
  updates: Partial<Task>;
}

export class UpdateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}
  execute(input: UpdateTaskInput): Promise<Task> {
    if (!input.id) {
      throw new Error("Id is required");
    }

    if (!input.updates.title && input.updates.title?.trim().length === 0) {
      throw new Error("Title is required");
    }

    return this.taskRepository.update(input.id, input.updates);
  }
}
