// src/core/composition.ts
import { db } from "../../adapters/db/drizzle/client";
import { DrizzleTaskRepository } from "../../adapters/db/drizzle/task-repository.drizzle";
import { CreateTaskUseCase } from "./tasks/create-task";
import { DeleteTaskUseCase } from "./tasks/delete.task";
import { ListTasksUseCase } from "./tasks/list-tasks";
import { UpdateTaskUseCase } from "./tasks/update-task";

const taskRepository = new DrizzleTaskRepository(db);

export const taskUseCases = {
  create: new CreateTaskUseCase(taskRepository),
  update: new UpdateTaskUseCase(taskRepository),
  delete: new DeleteTaskUseCase(taskRepository),
  listAll: new ListTasksUseCase(taskRepository),
};
