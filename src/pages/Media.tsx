import { useEffect, useState } from "react";
import api from "../api/api";

type MediaFile = {
  id: string;
  name: string;
  url: string;
};

const isImage = (name: string) =>
  /\.(jpg|jpeg|png|gif|webp)$/i.test(name);
const isVideo = (name: string) =>
  /\.(mp4|webm|ogg)$/i.test(name);
const isAudio = (name: string) =>
  /\.(mp3|wav|ogg)$/i.test(name);

export default function Media() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFiles = () => {
    setLoading(true);
    api
      .get("/media")
      .then((res) => setFiles(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
  api.get("/media").then((res) => setFiles(res.data));
}, []);


  const deleteFile = async (file: MediaFile) => {
    const ok = confirm(`Delete "${file.name}" ?`);
    if (!ok) return;

    await api.delete(`/media/${file.id}`);
    loadFiles();
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">My Media</h2>

      <div className="grid grid-cols-3 gap-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="bg-white rounded-xl shadow hover:shadow-lg p-4 flex flex-col gap-3"
            >

            {/* PREVIEW */}
            {isImage(file.name) && (
              <img
                src={file.url}
                className="h-44 w-full object-cover rounded-lg"
                />

            )}

            {isVideo(file.name) && (
              <video src={file.url} controls className="h-40 rounded" />
            )}

            {isAudio(file.name) && <audio src={file.url} controls />}

            {!isImage(file.name) &&
              !isVideo(file.name) &&
              !isAudio(file.name) && (
                <div className="h-40 flex items-center justify-center bg-gray-100 rounded">
                  No preview
                </div>
              )}

            <p className="text-sm truncate">{file.name}</p>

            <div className="flex justify-between text-sm font-medium">
                <button
                    onClick={() => window.open(file.url, "_blank")}
                    className="text-blue-600 hover:underline"
                >
                    Open
                </button>

                <button
                    onClick={() => deleteFile(file)}
                    className="text-red-500 hover:underline"
                >
                    Delete
                </button>
                </div>

          </div>
        ))}
      </div>
    </div>
  );
}
