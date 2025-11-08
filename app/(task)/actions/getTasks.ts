import { taskUseCases } from "@/src/core/composition";
import { Task } from "@/src/core/entities/Task";

export async function getTasksAction({ id, status }: Pick<Task, "id" | "status">) {
  if (id) {
    return await taskUseCases.findById.execute(id);
  }

  if (status) {
    return await taskUseCases.listByStatus.execute({ status });
  }

  return await taskUseCases.listAll.execute();
}