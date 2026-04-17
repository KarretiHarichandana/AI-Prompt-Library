import { useState } from "react";
import { addPrompt } from "../services/api";

const AddPrompt = ({ refresh }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [complexity, setComplexity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.length < 3) return alert("Title too short");
    if (content.length < 20) return alert("Content too short");

    await addPrompt({ title, content, complexity });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />
      <input
        placeholder="Complexity"
        onChange={(e) => setComplexity(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
};

export default AddPrompt;
