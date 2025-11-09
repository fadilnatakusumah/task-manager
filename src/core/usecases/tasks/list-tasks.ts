import { Task, TaskStatus } from "../../entities/Task";
import { TaskRepository } from "../../ports/TaskRepository";

export class ListTasksUseCase {
  constructor(private taskRepository: TaskRepository) { }

  async execute({ status, q }: { status?: TaskStatus, q?: string }): Promise<Task[]> {
    return this.taskRepository.findAll({ status, q });
  }
}
