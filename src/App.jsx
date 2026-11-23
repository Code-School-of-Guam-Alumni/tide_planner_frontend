import axios from "axios";
import { Header } from "./Header";
import { TasksPage } from "./TasksPage";
import { Footer } from "./Footer";

axios.defaults.baseURL = "http://localhost:3000/api/v1";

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
