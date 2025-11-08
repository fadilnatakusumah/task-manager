"use server"

import { taskUseCases } from "@/src/core/composition";
import { Task } from "@/src/core/entities/Task";

export async function deleteTaskAction({ id }: Pick<Task, "id">) {
  return await taskUseCases.delete.execute({ id });
}