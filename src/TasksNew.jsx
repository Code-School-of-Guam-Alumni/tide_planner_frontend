export function TasksNew(props) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const params = new FormData(form);
    console.log(params.get("title"));
    const resetForm = () => {
      form.reset();
    };
    props.onCreate(params, resetForm);
  };

  return (
    <div>
      <h2>New task</h2>
      <form onSubmit={handleSubmit}>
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
