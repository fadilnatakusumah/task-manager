import { taskUseCases } from "@/src/core/usecases/composition";
import { Task } from "@/src/core/entities/Task";

export async function getTasksAction({ status, q } = {} as Pick<Task, "status"> & { q?: string }) {
  return await taskUseCases.listAll.execute({ q, status });
}