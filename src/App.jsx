import React from "react";
import { useState } from "react";
import EmailForm from "./components/EmailForm";
import UploadForm from "./components/UploadForm";
import ResultsTable from "./components/ResultsTable";
import "./App.css";

function App() {
  const [parsed, setParsed] = useState({ valid: [], invalid: [] });
  const [sendResult, setSendResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Mass Mailer Dispatcher</h1>
        <UploadForm
          onParsed={(d) => {
            setParsed(d);
            setSendResult(null);
          }}
        />
        <ResultsTable
          valid={parsed.valid || []}
          invalid={parsed.invalid || []}
          sendResult={sendResult}
        />
        <EmailForm
          validRecipients={parsed.valid || []}
          onResult={(r) => setSendResult(r)}
        />
      </div>
    </div>
  );
}

export default App;
