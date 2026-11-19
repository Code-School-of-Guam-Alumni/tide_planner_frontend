import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";

export function TasksPage() {
  return (
    <main>
      <TasksNew />
      <TasksIndex />
      <TasksShow />
    </main>
  );
}
