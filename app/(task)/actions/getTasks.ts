import { taskUseCases } from "@/src/core/composition";
import { Task } from "@/src/core/entities/Task";

export async function getTasksAction({ status } = {} as Pick<Task, "status">) {
  if (status) {
    return await taskUseCases.listByStatus.execute({ status });
  }

  return await taskUseCases.listAll.execute();
}