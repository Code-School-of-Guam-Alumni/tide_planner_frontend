import axios from "axios";
import { useState, useEffect } from "react";
import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";

export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleIndex = () => {
    axios.get("/tasks").then((response) => {
      console.log(response.data);
      setTasks(response.data);
      setLoading(false);
    }).catch((error) => {
      setError(`Could not load tasks: ${error.message}`);
      setLoading(false);
    });
  };

  useEffect(handleIndex, []);

  let tasksContent;
  if (loading) {
    tasksContent = <p className="muted">Loading tasks...</p>;
  } else if (error) {
    tasksContent = <p className="error">{error}</p>;
  } else {
    tasksContent = <TasksIndex tasksProp={tasks} />;
  }

  return (
    <main>
      <TasksNew />
      {tasksContent}
      <TasksShow />
    </main>
  );
}
