// src/core/composition.ts
import { db } from "../adapters/db/drizzle/client";
import { DrizzleTaskRepository } from "../adapters/db/drizzle/task-repository.drizzle";
import { CreateTaskUseCase } from "./usecases/create-task";
import { DeleteTaskUseCase } from "./usecases/delete.task";
import { ListTasksUseCase } from "./usecases/list-tasks";
import { UpdateTaskUseCase } from "./usecases/update-task";

const taskRepository = new DrizzleTaskRepository(db);

export const taskUseCases = {
  create: new CreateTaskUseCase(taskRepository),
  update: new UpdateTaskUseCase(taskRepository),
  delete: new DeleteTaskUseCase(taskRepository),
  listAll: new ListTasksUseCase(taskRepository),
};
