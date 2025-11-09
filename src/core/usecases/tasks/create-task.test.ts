import { TaskFactory } from "../../entities/Task";
import { CreateTaskUseCase } from "./create-task";
import { InMemoryTaskRepository } from "./tests/in-memory-task-repository";

describe("CreateTask use case", () => {
  it("should creates a task", async () => {
    const repo = new InMemoryTaskRepository();
    const createTaskUseCase = new CreateTaskUseCase(repo);


    const task = TaskFactory.create({
      title: "hello world",
      description: "demo",
      status: "todo",
    });

    const result = await createTaskUseCase.execute({ title: task.title, description: task.description ?? null, status: task.status });

    const all = await repo.findAll();

    expect(result.title).toBe("hello world");
    expect(all.length).toBe(1);
  });
});
