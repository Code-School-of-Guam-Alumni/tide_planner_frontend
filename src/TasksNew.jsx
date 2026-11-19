export function TasksNew() {
  return (
    <div>
      <h2>New task</h2>
      <form>
        <label>
          Title
          <input name="title" type="text" />
        </label>
        <label>
          Due date
          <input name="due_on" type="date" />
        </label>
        <button type="submit">Add task</button>
      </form>
    </div>
  );
}
