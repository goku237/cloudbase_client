import { useState } from "react";
import api from "../api/api";

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);

  const upload = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("file", file);

    await api.post("/media/upload", formData, {
      onUploadProgress: (e) => {
        if (e.total) {
          setProgress(Math.round((e.loaded * 100) / e.total));
        }
      },
    });

    alert("Upload successful");
    setProgress(0);
    setFile(null);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Upload Media</h2>

      <input
        type="file"
        className="mb-4"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button
        onClick={upload}
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
      >
        Upload
      </button>

      {progress > 0 && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 h-2 rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm mt-1">{progress}%</p>
        </div>
      )}
    </div>
  );
}
