import { useEffect, useState } from "react";
import { getPrompts } from "../services/api";

const PromptList = () => {
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    const data = await getPrompts();
    setPrompts(data);
  };

  return (
    <div>
      <h2>All Prompts</h2>
      {prompts.map((p) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>Complexity: {p.complexity}</p>

          {/* ✅ ADD THIS BUTTON */}
          <button onClick={() => (window.location.href = `/prompt/${p.id}`)}>
            View
          </button>
        </div>
      ))}
    </div>
  );
};

export default PromptList;
