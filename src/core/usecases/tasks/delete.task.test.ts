import { Task } from "../../entities/Task";
import { InMemoryTaskRepository } from "./tests/in-memory-task-repository";
import { CreateTaskUseCase } from "./create-task";
import { DeleteTaskUseCase } from "./delete.task";


describe("DeleteTask use case", () => {
  it("should delete a task", async () => {
    const repo = new InMemoryTaskRepository();
    const createTaskUseCase = new CreateTaskUseCase(repo);
    const deleteTaskUseCase = new DeleteTaskUseCase(repo);

    const task = Task.create({
      title: "hello world",
      description: "demo",
      status: "todo",
    });

    const result = await createTaskUseCase.execute({ title: task.title, description: task.description ?? null, status: task.status });

    const all = await repo.findAll();

    expect(result.title).toBe("hello world");
    expect(all.length).toBe(1);


    // delete task
    const deleted = await deleteTaskUseCase.execute({ id: result.id });
    expect(deleted.title).toBe("hello world");

    const allAfterDelete = await repo.findAll();
    expect(allAfterDelete.length).toBe(0);
  })
})