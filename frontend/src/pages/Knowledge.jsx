import React, { useEffect, useState } from "react";
import axios from "axios";
export default function Knowledge() {
  const [items, setItems] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const API = import.meta.env.VITE_API_BASE || "http://localhost:4000";

  const fetch = async () => {
    const res = await axios.get(`${API}/api/knowledge`);
    setItems(res.data.data || []);
  };
  useEffect(() => {
    fetch();
  }, []);

  const submit = async () => {
    if (!question || !answer) return alert("question+answer required");
    await axios.post(`${API}/api/knowledge`, {
      questionPattern: question,
      answer,
      tags: [],
    });
    setQuestion("");
    setAnswer("");
    fetch();
  };

  return (
    <div>
      <h2 className="text-xl font-medium mb-4">Learned Answers</h2>
      <div className="mb-4 p-4 bg-white rounded shadow">
        <input
          placeholder="Question pattern"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <textarea
          placeholder="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <div className="flex justify-end">
          <button
            className="px-3 py-1 rounded bg-orange-500 text-white"
            onClick={submit}
          >
            Add / Update
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {items.map((k) => (
          <div key={k._id} className="bg-white p-3 rounded shadow">
            <div className="text-sm text-gray-600">
              Pattern: {k.questionPattern}
            </div>
            <div className="mt-1">{k.answer}</div>
            <div className="text-xs text-gray-400 mt-2">
              Updated: {new Date(k.updatedAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
