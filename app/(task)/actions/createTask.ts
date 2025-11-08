"use server"

import { taskUseCases } from "@/src/core/composition";
import { Task } from "@/src/core/entities/Task";

export async function createTaskAction({
  title,
  description,
  status,
}: Pick<Task, "title" | "description" | "status">) {
  return taskUseCases.create.execute({ title, description: description ?? "", status });
}