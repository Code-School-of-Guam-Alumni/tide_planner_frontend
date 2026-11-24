export function TasksIndex({ tasks, onShow }) {
  return (
    <div>
      <h1>My tasks ({tasks.length})</h1>
      {tasks.map((task) => {
        let statusText;
        if (task.done) {
          statusText = "Done";
        } else {
          statusText = "Not done yet";
        }
        const showThisTask = () => {
          onShow(task);
        };
        return (
          <div key={task.id} className="card">
            <h2>{task.title}</h2>
            <p>Due {task.due_on}</p>
            <p>{statusText}</p>
            <button className="secondary" onClick={showThisTask}>
              Edit
            </button>
          </div>
        );
      })}
    </div>
  );
}
