import { Task } from "../entities/Task";
import { TaskRepository } from "../ports/TaskRepository";

export class FindTaskByIdUseCase {
  constructor(private taskRepository: TaskRepository) { }
  async execute(id: string): Promise<Task | null> {
    return await this.taskRepository.findById(id);
  }
}