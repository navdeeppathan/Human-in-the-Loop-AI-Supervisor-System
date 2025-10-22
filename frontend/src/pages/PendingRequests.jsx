import React, { useEffect, useState } from "react";
import axios from "axios";

function ReplyModal({ open, onClose, request, onSubmit }) {
  const [answer, setAnswer] = useState("");
  const [markKnowledge, setMarkKnowledge] = useState(true);
  useEffect(() => {
    if (open) {
      setAnswer("");
      setMarkKnowledge(true);
    }
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded shadow w-full max-w-xl">
        <h3 className="text-lg font-semibold mb-2">Reply to request</h3>
        <p className="text-sm text-gray-600 mb-4">{request?.question}</p>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={5}
          className="w-full p-2 border rounded mb-3"
        />
        <label className="flex items-center gap-2 mb-3">
          <input
            type="checkbox"
            checked={markKnowledge}
            onChange={(e) => setMarkKnowledge(e.target.checked)}
          />{" "}
          Mark as learned
        </label>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 rounded border">
            Cancel
          </button>
          <button
            className="px-3 py-2 rounded bg-orange-500 text-white"
            onClick={() => onSubmit({ answer, markKnowledge })}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PendingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const API = import.meta.env.VITE_API_BASE || "http://localhost:4000";

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/api/help-requests?status=pending`);
      setRequests(res.data.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleReply = (r) => {
    setSelected(r);
    setModalOpen(true);
  };

  const submitReply = async ({ answer, markKnowledge }) => {
    try {
      const body = {
        requestId: selected._id,
        supervisorName: "Supervisor-UI",
        answer,
        markKnowledge,
      };
      await axios.post(`${API}/api/help-requests/reply`, body);
      setModalOpen(false);
      fetchRequests();
      alert("Reply sent");
    } catch (e) {
      console.error(e);
      alert("Failed");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-medium mb-4">Pending Requests</h2>
      <div className="space-y-3">
        {loading && <div>Loading...</div>}
        {!loading && requests.length === 0 && (
          <div className="text-gray-600">No pending requests.</div>
        )}
        {requests.map((r) => (
          <div
            key={r._id}
            className="p-4 bg-white rounded shadow-sm flex items-start justify-between"
          >
            <div>
              <div className="text-sm text-gray-600">
                From: {r.customer?.phone || "unknown"}
              </div>
              <div className="mt-1">{r.question}</div>
              <div className="text-xs text-gray-400 mt-2">
                {new Date(r.createdAt).toLocaleString()}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                className="px-3 py-1 rounded bg-orange-500 text-white"
                onClick={() => handleReply(r)}
              >
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>

      <ReplyModal
        open={modalOpen}
        request={selected}
        onClose={() => setModalOpen(false)}
        onSubmit={submitReply}
      />
    </div>
  );
}
