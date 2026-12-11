import axios from "axios";
import { useState } from "react";
import { Header } from "./Header";
import { TasksPage } from "./TasksPage";
import { Footer } from "./Footer";
import { LoginForm } from "./LoginForm";
import { SignupForm } from "./SignupForm";

axios.defaults.baseURL = "http://localhost:3000/api/v1";

const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(token !== null);

  const handleLogin = (jwt) => {
    localStorage.setItem("token", jwt);
    axios.defaults.headers.common["Authorization"] = `Bearer ${jwt}`;
    setIsLoggedIn(true);
  };

  let content;
  if (isLoggedIn) {
    content = <TasksPage />;
  } else {
    content = (
      <div>
        <LoginForm onLogin={handleLogin} />
        <SignupForm />
      </div>
    );
  }

  return (
    <div>
      <Header />
      {content}
      <Footer />
    </div>
  );
}

export default App;
