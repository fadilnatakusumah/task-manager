"use server";

import { taskUseCases } from "@/src/core/usecases/composition";
import { Task } from "@/src/core/entities/Task";
import { revalidatePath } from "next/cache";

export async function updateTaskAction({
  id,
  updates,
}: Pick<Task, "id"> & { updates: Partial<Task> }) {
  const updatedTask = await taskUseCases.update.execute({ id, updates });
  revalidatePath("/");
  return updatedTask;
}