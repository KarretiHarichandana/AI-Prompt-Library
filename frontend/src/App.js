import PromptList from "./components/PromptList";
import AddPrompt from "./components/AddPrompt";
import PromptDetail from "./components/PromptDetails";
import { useState } from "react";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  const path = window.location.pathname;

  if (path.startsWith("/prompt/")) {
    return (
      <div className="container">
        <h1>AI Prompt Library</h1>
        <div className="card">
          <PromptDetail />
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>AI Prompt Library</h1>

      <div className="form-container">
        <AddPrompt refresh={reload} />
      </div>

      <div className="list-container">
        <PromptList refresh={refresh} />
      </div>
    </div>
  );
}

export default App;
