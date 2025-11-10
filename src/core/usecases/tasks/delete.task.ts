import { Task } from "../../entities/Task";
import { TaskRepository } from "../../ports/repositories-interface";

interface DeleteTaskInput {
  id: string;
}

export class DeleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) { }

  async execute(input: DeleteTaskInput): Promise<Task> {
    // simple validation
    if (!input.id) {
      throw new Error("Id is required");
    }

    const task = await this.taskRepository.delete(input.id);

    return task;
  }
}
