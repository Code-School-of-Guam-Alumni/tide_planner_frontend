export function TasksShow(props) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new FormData(event.target);
    props.onUpdate(props.task.id, params);
  };

  const handleDestroyClick = () => {
    if (window.confirm("Delete this task?")) {
      props.onDestroy(props.task.id);
    }
  };

  return (
    <div>
      <h2>Task details</h2>
      <p>{props.task.title}</p>
      <p>Due {props.task.due_on}</p>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" type="text" defaultValue={props.task.title} />
        </label>
        <label>
          Due date
          <input name="due_on" type="date" defaultValue={props.task.due_on} />
        </label>
        <button type="submit">Update task</button>
      </form>
      <button className="danger" onClick={handleDestroyClick}>
        Delete task
      </button>
    </div>
  );
}
