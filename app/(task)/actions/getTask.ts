import { taskUseCases } from "@/src/core/composition";

export async function getTaskAction(id: string) {
  return await taskUseCases.findById.execute(id);
}