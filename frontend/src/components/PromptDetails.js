import { useEffect, useState } from "react";
import { getPromptById } from "../services/api";

const PromptDetail = () => {
  const [prompt, setPrompt] = useState(null);

  const id = window.location.pathname.split("/").pop();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getPromptById(id);
    setPrompt(data);
  };

  if (!prompt) return <p>Loading...</p>;

  return (
    <div>
      <h2>{prompt.title}</h2>
      <p>{prompt.content}</p>
      <p>Complexity: {prompt.complexity}</p>
      <p>Views: {prompt.view_count}</p>
    </div>
  );
};

export default PromptDetail;
