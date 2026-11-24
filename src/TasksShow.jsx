export function TasksShow(props) {
  return (
    <div>
      <h2>Task details</h2>
      <p>{props.task.title}</p>
      <p>Due {props.task.due_on}</p>
    </div>
  );
}
