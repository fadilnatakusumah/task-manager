import SearchInput from "@/components/customs/SearchInput";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
import Image from "next/image";
import { getTasksAction } from "./(task)/actions/getTasks";
import {
  use,
  //  useActionState
} from "react";

import { createTaskAction } from "./(task)/actions/createTask";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import ListTasks from "@/components/customs/ListTasks";
import CreateTaskForm from "@/components/customs/CreateTaskForm";

export default async function Home() {
  const tasks = await getTasksAction();

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="container max-w-6xl px-10">
        <h1 className="font-bold text-3xl text-center">Task Manager</h1>
        <div className="space-y-4 my-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <CreateTaskForm />
          <ListTasks tasks={tasks} />
        </div>
      </div>
    </main>
  );
}
