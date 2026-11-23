import axios from "axios";
import { Header } from "./Header";
import { TasksPage } from "./TasksPage";
import { Footer } from "./Footer";

axios.defaults.baseURL = "http://localhost:3000/api/v1";

// For now we borrow a token from HTTPie. The login lessons replace this.
const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

function App() {
  return (
    <div>
      <Header />
      <TasksPage />
      <Footer />
    </div>
  );
}

export default App;
