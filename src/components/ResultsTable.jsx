import React from "react";

export default function ResultsTable({ valid, invalid, sendResult }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <div className="p-3 border rounded bg-white">
        <h3 className="font-semibold mb-1">Valid Emails ({valid.length})</h3>
        <div className="text-sm max-h-40 overflow-auto">
          {valid.map((e) => (
            <div key={e} className="text-green-700">
              {e}
            </div>
          ))}
        </div>
      </div>
      <div className="p-3 border rounded bg-white">
        <h3 className="font-semibold mb-1">
          Invalid Emails ({invalid.length})
        </h3>
        <div className="text-sm max-h-40 overflow-auto">
          {invalid.map((e) => (
            <div key={e} className="text-red-600">
              {e}
            </div>
          ))}
        </div>
      </div>
      {sendResult && (
        <div className="col-span-full p-3 border rounded bg-gray-50">
          <h3 className="font-semibold mb-2">Send Results</h3>
          {sendResult.result.map((r) => (
            <div key={r.to}>
              <span className="font-medium">{r.to}:</span>{" "}
              {r.status === "sent" ? (
                <span className="text-green-600">Sent</span>
              ) : (
                <span className="text-red-600">
                  Error ({r.error || "unknown"})
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
