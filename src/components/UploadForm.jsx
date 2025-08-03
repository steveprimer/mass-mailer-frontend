import React from "react";
import { useState } from "react";

export default function UploadForm({ onParsed }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    const form = new FormData();
    form.append("file", file);
    const res = await fetch(
      "https://mass-mailer-backend.onrender.com/api/upload/parse",
      {
        method: "POST",
        body: form,
      }
    );
    const data = await res.json();
    setLoading(false);
    onParsed(data);
  };

  return (
    <div className="p-4 border rounded shadow-sm bg-white">
      <h2 className="text-lg font-semibold mb-2">Upload CSV of recipients</h2>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-1"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Parsing..." : "Upload & Validate"}
        </button>
      </form>
    </div>
  );
}
