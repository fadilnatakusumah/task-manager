"use server";

import { taskUseCases } from "@/src/core/usecases/composition";
import { Task } from "@/src/core/entities/Task";
import { revalidatePath } from "next/cache";

export async function createTaskAction(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as Task["status"];
  const newTask = await taskUseCases.create.execute({
    title,
    description: description ?? "",
    status,
  });
  revalidatePath("/");
  return newTask;
}