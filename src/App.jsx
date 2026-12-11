import axios from "axios";
import { useState, useEffect } from "react";
import { Header } from "./Header";
import { TasksPage } from "./TasksPage";
import { Footer } from "./Footer";
import { LoginForm } from "./LoginForm";
import { SignupForm } from "./SignupForm";

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api/v1";

const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(token !== null);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (jwt) => {
    localStorage.setItem("token", jwt);
    axios.defaults.headers.common["Authorization"] = `Bearer ${jwt}`;
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleMe = () => {
    if (isLoggedIn) {
      axios.get("/me").then((response) => {
        setCurrentUser(response.data);
      }).catch((error) => {
        if (error.response && error.response.status === 401) {
          handleLogout();
        }
      });
    }
  };

  useEffect(handleMe, [isLoggedIn]);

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
      <Header currentUser={currentUser} onLogout={handleLogout} />
      {content}
      <Footer />
    </div>
  );
}

export default App;
