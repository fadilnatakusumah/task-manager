"use client";

import { createTaskAction } from "@/app/(task)/actions/createTask";
import { useRef, useState } from "react";
import { Button } from "../ui/button";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

export default function CreateTaskForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  async function submitAction(formData: FormData) {
    formData.append("status", selectedStatus);
    await createTaskAction(formData);
    formRef.current?.reset();
    setSelectedStatus("");
  }

  return (
    <form
      ref={formRef}
      action={submitAction}
      className="space-y-4 border p-4 rounded-md h-fit"
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title-task">Title</FieldLabel>
          <Input
            id="title-task"
            name="title"
            placeholder="Title of the task"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="description-task">Description</FieldLabel>
          <Textarea
            name="description"
            required
            id="description-task"
            placeholder="Description of the task"
            className="resize-none"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="status-task">Status</FieldLabel>
          <Select
            name="status"
            onValueChange={setSelectedStatus}
            value={selectedStatus}
          >
            <SelectTrigger id="status-task">
              <SelectValue placeholder="Select a status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todo">Todo</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
