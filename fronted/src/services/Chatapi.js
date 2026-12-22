import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/ai",
  headers: {
    "Content-Type": "application/json"
  }
});

export const sendMessage = async (userId, question) => {
  const response = await api.post("/chat", {
    userId,
    question
  });

  return response.data;
};