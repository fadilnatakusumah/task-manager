import { Task } from "../../entities/Task";
import { InMemoryTaskRepository } from "./tests/in-memory-task-repository";
import { ListTasksUseCase } from "./list-tasks";

describe("ListTasks use case", () => {
  it("should list all tasks", async () => {
    const repo = new InMemoryTaskRepository();
    const listTasksUseCase = new ListTasksUseCase(repo);

    const task = Task.create({
      title: "hello world",
      description: "demo",
      status: "todo",
    });

    await repo.create(task);
    await repo.create(task);

    const result = await listTasksUseCase.execute({});

    expect(result.length).toBe(2);

  });
})