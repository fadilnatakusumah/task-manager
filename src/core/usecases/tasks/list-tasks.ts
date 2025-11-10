import { getServerSession } from "next-auth";
import { Task, TaskStatus } from "../../entities/Task";
import { TaskRepository } from "../../ports/repositories-interface";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { getCurrentUserSession } from "@/lib/auth";

export class ListTasksUseCase {
  constructor(private taskRepository: TaskRepository) { }

async execute({ status, q }: { status?: TaskStatus, q?: string }): Promise<Task[]> {
    return this.taskRepository.findAll({ status, q });
  }
}
