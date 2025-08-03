import React from "react";
import { useState } from "react";

export default function EmailForm({ validRecipients, onResult }) {
  const [subject, setSubject] = useState("Hello from Mass Mailer");
  const [message, setMessage] = useState("This is a test bulk email.");
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (validRecipients.length === 0) return;
    setSending(true);
    const res = await fetch(
      "https://mass-mailer-backend.onrender.com/api/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          message,
          recipients: validRecipients,
        }),
      }
    );
    const data = await res.json();
    setSending(false);
    onResult(data);
  };

  return (
    <div className="p-4 border rounded shadow-sm bg-white mt-4">
      <h2 className="text-lg font-semibold mb-2">Compose & Send</h2>
      <div className="flex flex-col gap-2">
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded h-32"
        />
        <button
          onClick={send}
          disabled={sending || validRecipients.length === 0}
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {sending ? "Sending..." : `Send to ${validRecipients.length} emails`}
        </button>
      </div>
    </div>
  );
}
