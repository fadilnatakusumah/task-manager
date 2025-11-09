// src/core/composition.ts
import { DrizzleUserRepository } from "@/src/adapters/db/repositories/user-repository.drizzle";
import { db } from "../../adapters/db/drizzle/client";
import { DrizzleTaskRepository } from "../../adapters/db/repositories/task-repository.drizzle";
import { SignUpUseCase } from "./auth/sign-up";
import { CreateTaskUseCase } from "./tasks/create-task";
import { DeleteTaskUseCase } from "./tasks/delete.task";
import { ListTasksUseCase } from "./tasks/list-tasks";
import { UpdateTaskUseCase } from "./tasks/update-task";
import { VerifyCredentialsUseCase } from "./auth/verify-credentials";

const taskRepository = new DrizzleTaskRepository(db);
const userRepository = new DrizzleUserRepository(db);

export const taskUseCases = {
  create: new CreateTaskUseCase(taskRepository),
  update: new UpdateTaskUseCase(taskRepository),
  delete: new DeleteTaskUseCase(taskRepository),
  listAll: new ListTasksUseCase(taskRepository),
};


export const userUseCases = {
  create: new SignUpUseCase(userRepository),
  verifyCredentials: new VerifyCredentialsUseCase(userRepository),
}