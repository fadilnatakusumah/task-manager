import { Task, TaskStatus } from "../entities/Task";
import { TaskRepository } from "../ports/TaskRepository";

interface ListTasksByStatusInput {
  status: TaskStatus;
}

export class ListTasksByStatusUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(input: ListTasksByStatusInput): Promise<Task[]> {
    return this.taskRepository.findByStatus(input.status);
  }
}
