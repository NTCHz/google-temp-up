// src/app/upload/page.tsx
"use client";

import { useState } from "react";

export default function UploadPage() {
  const [status, setStatus] = useState<string>("");
  const [link, setLink] = useState<string>("");

  async function onSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;

    const form = new FormData();
    form.append("file", f);
    form.append("public", "true"); // set to "false" if you want it private

    setStatus("Uploading...");
    setLink("");

    const res = await fetch("/api/upload", { method: "POST", body: form });
    const data = await res.json();

    if (!res.ok) {
      setStatus(`Error: ${data.error || "failed"}`);
      return;
    }

    setStatus("Done ✅");
    setLink(data.webViewLink || data.webContentLink || "");
  }

  return (
    <div className="p-6 max-w-lg space-y-4">
      <h1 className="text-xl font-semibold">Upload photo to Google Drive</h1>
      <input accept="image/*" type="file" onChange={onSelect} />
      <p>{status}</p>
      {link && (
        <a href={link} className="text-blue-600 underline" target="_blank">
          Open in Drive
        </a>
      )}
    </div>
  );
}
