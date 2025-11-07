import { Task } from "../entities/Task";
import { TaskRepository } from "../ports/TaskRepository";

interface DeleteTaskInput {
  id: string;
}

export class DeleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(input: DeleteTaskInput): Promise<Task> {
    // simple validation
    if (!input.id) {
      throw new Error("Id is required");
    }

    // simple validation
    const task = await this.taskRepository.findById(input.id);
    if (!task) {
      throw new Error("Task not found");
    }

    await this.taskRepository.delete(input.id);
    
    return task;
  }
}
