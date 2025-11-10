import { getTasksAction } from "./(task)/actions/getTasks";

import CreateTaskForm from "@/components/customs/CreateTaskForm";
import ListTasks from "@/components/customs/ListTasks";
import SignoutButton from "@/components/customs/SignoutButton";
import { TaskStatus } from "@/src/core/entities/Task";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string;
    q?: string;
  }>;
}) {
  const status = (await searchParams).status as TaskStatus;
  const q = (await searchParams).q;

  const tasks = await getTasksAction({ status, q });

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="container max-w-6xl px-10">
        <div className="flex justify-between gap-2">
          <h1 className="font-bold text-3xl text-center">Task Manager</h1>
          <SignoutButton />
        </div>
        <div className="space-y-4 my-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <CreateTaskForm />
          <ListTasks {...{ q, status }} tasks={tasks} />
        </div>
      </div>
    </main>
  );
}
