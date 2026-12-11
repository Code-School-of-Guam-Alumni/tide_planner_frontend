import axios from "axios";
import { useState } from "react";

export function LoginForm(props) {
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new FormData(event.target);
    axios.post("/login", params).then((response) => {
      setError("");
      props.onLogin(response.data.jwt);
    }).catch((error) => {
      if (error.response && error.response.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError(`Could not log in: ${error.message}`);
      }
    });
  };

  let errorMessage;
  if (error) {
    errorMessage = <p className="error">{error}</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Log in</h2>
      <label>
        Email
        <input name="email" type="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" />
      </label>
      <button type="submit">Log in</button>
      {errorMessage}
    </form>
  );
}
