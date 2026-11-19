export function TasksIndex(props) {
  return (
    <div>
      <h1>My tasks ({props.tasks.length})</h1>
      {props.tasks.map((task) => (
        <div key={task.id} className={task.done ? "card done" : "card"}>
          <h2>{task.title}</h2>
          <p>Due {task.due_on}</p>
          <p>{task.done ? "Done" : "Not done yet"}</p>
        </div>
      ))}
    </div>
  );
}
