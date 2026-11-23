export function TasksIndex(props) {
  return (
    <div>
      <h1>My tasks ({props.tasksProp.length})</h1>
      {props.tasksProp.map((task) => {
        let statusText;
        if (task.done) {
          statusText = "Done";
        } else {
          statusText = "Not done yet";
        }
        return (
          <div key={task.id} className="card">
            <h2>{task.title}</h2>
            <p>Due {task.due_on}</p>
            <p>{statusText}</p>
          </div>
        );
      })}
    </div>
  );
}
