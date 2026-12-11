import axios from "axios";
import { useState } from "react";

export function SignupForm() {
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const params = new FormData(form);
    axios.post("/users", params).then(() => {
      form.reset();
      setErrors([]);
      setMessage("Account created. You can log in now.");
    }).catch((error) => {
      let messages = [`Could not sign up: ${error.message}`];
      if (error.response) {
        if (error.response.status === 422) {
          messages = error.response.data.errors;
        }
      }
      setErrors(messages);
      setMessage("");
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign up</h2>
      <label>
        Name
        <input name="name" type="text" />
      </label>
      <label>
        Email
        <input name="email" type="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" />
      </label>
      <button type="submit">Sign up</button>
      {errors.map((error) => {
        return <p key={error} className="error">{error}</p>;
      })}
      <p className="muted">{message}</p>
    </form>
  );
}
