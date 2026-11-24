import axios from "axios";
import { useState, useEffect } from "react";
import { TasksIndex } from "./TasksIndex";
import { TasksNew } from "./TasksNew";
import { TasksShow } from "./TasksShow";
import { Modal } from "./Modal";

export function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createErrors, setCreateErrors] = useState([]);
  const [isTasksShowVisible, setIsTasksShowVisible] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [updateErrors, setUpdateErrors] = useState([]);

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
      // const nextTasks = Array.from(tasks);
      // nextTasks.push(response.data);
      // setTasks(nextTasks);
      setTasks([...tasks, response.data]);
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

  const handleShow = (task) => {
    setCurrentTask(task);
    setIsTasksShowVisible(true);
    setUpdateErrors([]);
  };

  const handleClose = () => {
    setIsTasksShowVisible(false);
  };

  const handleUpdate = (id, params) => {
    axios.patch(`/tasks/${id}`, params).then((response) => {
      const updatedTask = response.data;
      const nextTasks = tasks.map((task) => {
        if (task.id === updatedTask.id) {
          return updatedTask;
        }
        return task;
      });
      setTasks(nextTasks);
      setIsTasksShowVisible(false);
      setUpdateErrors([]);
    }).catch((error) => {
      let messages = [`Could not update the task: ${error.message}`];
      if (error.response) {
        if (error.response.status === 422) {
          messages = error.response.data.errors;
        }
      }
      setUpdateErrors(messages);
    });
  };

  const handleDestroy = (id) => {
    axios.delete(`/tasks/${id}`).then(() => {
      const remainingTasks = tasks.filter((task) => task.id !== id);
      setTasks(remainingTasks);
      setIsTasksShowVisible(false);
      setUpdateErrors([]);
    }).catch((error) => {
      setUpdateErrors([`Could not delete the task: ${error.message}`]);
    });
  };

  let tasksContent;
  if (loading) {
    tasksContent = <p className="muted">Loading tasks...</p>;
  } else if (error) {
    tasksContent = <p className="error">{error}</p>;
  } else {
    tasksContent = <TasksIndex tasksProp={tasks} onShow={handleShow} />;
  }

  return (
    <main>
      <TasksNew onCreate={handleCreate} />
      {createErrors.map((message) => {
        return <p key={message} className="error">{message}</p>;
      })}
      {tasksContent}
      <Modal show={isTasksShowVisible} onClose={handleClose}>
        <TasksShow task={currentTask} onUpdate={handleUpdate} onDestroy={handleDestroy} />
        {updateErrors.map((message) => {
          return <p key={message} className="error">{message}</p>;
        })}
      </Modal>
    </main>
  );
}
