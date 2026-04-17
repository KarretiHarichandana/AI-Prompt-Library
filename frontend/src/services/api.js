const BASE_URL = "http://localhost:5000/api/prompts";



// export const getPrompts = async () => {
//   const res = await fetch(BASE_URL);
//   return res.json();
// };


export const getPrompts = async () => {
  try {
    const res = await fetch(BASE_URL);
    return await res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};






export const addPrompt = async (data) => {
  await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const getPromptById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};
