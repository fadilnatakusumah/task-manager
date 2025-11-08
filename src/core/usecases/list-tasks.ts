import { Task } from "../entities/Task";
import { TaskRepository } from "../ports/TaskRepository";

export class ListTasksUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(): Promise<Task[]> {
    return this.taskRepository.findAll();
  }
}
