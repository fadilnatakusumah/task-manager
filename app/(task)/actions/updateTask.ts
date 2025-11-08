import { taskUseCases } from "@/src/core/composition";
import { Task } from "@/src/core/entities/Task";

export async function updateTaskAction({ id, updates }: Pick<Task, "id"> & { updates: Partial<Task> }) {
  return await taskUseCases.update.execute({ id, updates })
}