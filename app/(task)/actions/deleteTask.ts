"use server"

import { taskUseCases } from "@/src/core/usecases/composition";
import { Task } from "@/src/core/entities/Task";
import { revalidatePath } from "next/cache";

export async function deleteTaskAction({ id }: Pick<Task, "id">) {
  const deletedTask = await taskUseCases.delete.execute({ id });
  revalidatePath("/");
  return deletedTask;
}