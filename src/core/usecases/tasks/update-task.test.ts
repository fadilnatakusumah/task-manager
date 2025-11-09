import { Task } from "../../entities/Task";
import { InMemoryTaskRepository } from "./tests/in-memory-task-repository";
import { CreateTaskUseCase } from "./create-task";
import { UpdateTaskUseCase } from "./update-task";

describe("UpdateTask use case", () => {
  it("should update task", async () => {
    const repo = new InMemoryTaskRepository();
    const createTaskUseCase = new CreateTaskUseCase(repo);
    const updateTaskUseCase = new UpdateTaskUseCase(repo);

    const task = Task.create({
      title: "hello world",
      description: "demo",
      status: "todo",
    });

    const result = await createTaskUseCase.execute({ title: task.title, description: task.description ?? null, status: task.status });

    const all = await repo.findAll();

    expect(result.title).toBe("hello world");
    expect(all.length).toBe(1);

    const updated = await updateTaskUseCase.execute({
      id: result.id,
      updates: { title: "new title" },
    });

    expect(updated.title).toBe("new title");
  });
})