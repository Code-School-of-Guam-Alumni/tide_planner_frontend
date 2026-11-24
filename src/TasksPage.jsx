import axios from "axios";
import { useState, useEffect } from "react";
import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";

export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createErrors, setCreateErrors] = useState([]);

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

  const handleCreate = (params, successCallback) => {
    axios.post("/tasks", params).then((response) => {
      const nextTasks = Array.from(tasks);
      nextTasks.push(response.data);
      setTasks(nextTasks);
      successCallback();
      setCreateErrors([]);
    }).catch((error) => {
      let messages = [`Could not save the task: ${error.message}`];
      if (error.response) {
        if (error.response.status === 422) {
          messages = error.response.data.errors;
        }
      }
      setCreateErrors(messages);
    });
  };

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
      <TasksNew onCreate={handleCreate} />
      {createErrors.map((message) => {
        return <p key={message} className="error">{message}</p>;
      })}
      {tasksContent}
      <TasksShow />
    </main>
  );
}
