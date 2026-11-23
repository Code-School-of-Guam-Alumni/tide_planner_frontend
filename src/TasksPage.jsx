import axios from "axios";
import { useEffect } from "react";
import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";

export function TasksPage() {
  const tasks = [
    { id: 1, title: "Pack for the beach cleanup", due_on: "2026-11-28", done: false },
    { id: 2, title: "Study for the history quiz", due_on: "2026-11-30", done: false },
    { id: 3, title: "Water the plants", due_on: "2026-11-25", done: true },
  ];

  const handleIndex = () => {
    axios.get("/tasks").then((response) => {
      console.log(response.data);
    });
  };

  useEffect(handleIndex, []);

  return (
    <main>
      <TasksNew />
      <TasksIndex tasksProp={tasks} />
      <TasksShow />
    </main>
  );
}
