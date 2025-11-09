"use client";

import { deleteTaskAction } from "@/app/(task)/actions/deleteTask";
import { updateTaskAction } from "@/app/(task)/actions/updateTask";
import { cn } from "@/lib/utils";
import { Task, TaskStatus } from "@/src/core/entities/Task";
import { EditIcon, Trash2Icon } from "lucide-react";
import { ChangeEvent, useState, useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "../ui/item";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import SearchInput from "./SearchInput";

function ListTasks({
  q,
  status,
  tasks,
}: {
  q?: string;
  status?: TaskStatus;
  tasks: Task[];
}) {
  const [isPending, startTransition] = useTransition();
  const [taskToEdit, setTaskToEdit] = useState<Partial<Task> | null>(null);

  async function deleteTask(id: string) {
    if (confirm("Are you sure you want to delete this task?")) {
      startTransition(async () => {
        await deleteTaskAction({ id });
        toast.success("Task deleted", {
          position: "top-center",
        });
      });
    }
  }

  async function updateTask() {
    startTransition(async () => {
      await updateTaskAction({ id: taskToEdit!.id!, updates: taskToEdit! });
      setTaskToEdit(null);
      toast.success("Task updated", {
        position: "top-center",
      });
    });
  }

  function changeValue(name: string) {
    return (
      value:
        | string
        | ChangeEvent<HTMLInputElement>
        | ChangeEvent<HTMLTextAreaElement>
    ) => {
      if (typeof value === "string") {
        setTaskToEdit((prev) => ({
          ...prev,
          [name]: value,
        }));
      } else {
        setTaskToEdit((prev) => ({
          ...prev,
          [name]: value.target.value,
        }));
      }
    };
  }

  return (
    <div>
      <SearchInput q={q} status={status} />

      <ul
        className="mt-4 space-y-2 max-h-[800px] overflow-y-auto scroll"
        style={{ scrollbarWidth: "thin" }}
      >
        {tasks?.length === 0 ? (
          <p className="text-center border rounded-md py-4 text-sm text-muted-foreground">
            Create your first task
          </p>
        ) : (
          tasks.map((t) => (
            <li key={t.id}>
              <Item variant="outline">
                {taskToEdit?.id === t.id ? (
                  <div className="w-full">
                    <div className="mb-2.5">
                      <FieldLabel htmlFor="title-task">Title</FieldLabel>
                      <Input
                        id="title-task"
                        name="title"
                        placeholder="Title"
                        required
                        value={taskToEdit.title}
                        onChange={changeValue("title")}
                      />
                    </div>
                    <div className="mb-2.5">
                      <FieldLabel htmlFor="description-task">
                        Description
                      </FieldLabel>
                      <Textarea
                        value={taskToEdit.description ?? ""}
                        name="description"
                        required
                        id="description-task"
                        placeholder="Description"
                        className="resize-none"
                        onChange={changeValue("description")}
                      />
                    </div>
                    <div className="mb-2.5 flex justify-between items-end">
                      <div>
                        <FieldLabel htmlFor="status-task">Status</FieldLabel>
                        <Select
                          name="status"
                          defaultValue="todo"
                          value={taskToEdit.status}
                          onValueChange={changeValue("status")}
                        >
                          <SelectTrigger id="status-task">
                            <SelectValue placeholder="Todo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todo">Todo</SelectItem>
                            <SelectItem value="in_progress">
                              In Progress
                            </SelectItem>
                            <SelectItem value="done">Done</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Button
                          className="mr-2"
                          variant={"ghost"}
                          onClick={() => setTaskToEdit(null)}
                        >
                          {`Cancel`}
                        </Button>
                        <Button disabled={isPending} onClick={updateTask}>
                          {isPending ? `Updating` : `Update`}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <ItemContent>
                      <ItemTitle>
                        {t.title}
                        <Badge
                          className={cn(
                            t.status === "done" && "bg-green-500",
                            t.status === "todo" && "bg-blue-500",
                            t.status === "in_progress" && "bg-yellow-500"
                          )}
                        >
                          {t.status.replace("_", " ").toUpperCase()}
                        </Badge>
                        <span
                          className="cursor-pointer"
                          onClick={() => setTaskToEdit(t)}
                        >
                          <EditIcon className="size-3.5" />
                        </span>
                        {isPending && t.id === taskToEdit?.id && (
                          <small>Updating...</small>
                        )}
                      </ItemTitle>
                      <small className="text-gray-400">ID: {t.id}</small>
                      <ItemDescription>
                        {t.description || (
                          <small>
                            <i>No description</i>
                          </small>
                        )}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        className="cursor-pointer"
                        onClick={() => deleteTask(t.id)}
                        title="delete"
                        variant="destructive"
                        size="sm"
                      >
                        <Trash2Icon className="size-4" />
                      </Button>
                    </ItemActions>
                  </>
                )}
              </Item>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default ListTasks;
