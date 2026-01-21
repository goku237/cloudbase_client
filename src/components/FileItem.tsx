type Props = {
  file: {
    id: string;
    name: string;
    storage_path: string;
  };
  folders: {
    id: string;
    name: string;
  }[];
  onDownload: (path: string) => void;
  onDelete: (id: string, path: string) => void;
  onRename: (id: string, name: string) => void;
  onMove: (id: string, folderId: string | null) => void;

  // ✅ ADDED (new)
  onShare: (id: string) => void;
};

export default function FileItem({
  file,
  folders,
  onDownload,
  onDelete,
  onRename,
  onMove,
  onShare, // ✅ ADDED
}: Props) {
  return (
    <div className="flex items-center justify-between border p-3 rounded hover:bg-gray-50">
      <span className="flex items-center gap-2">
        📄 <span className="truncate">{file.name}</span>
      </span>

      <div className="flex gap-4 items-center">
        {/* MOVE */}
        <select
          className="border text-sm px-2 py-1 rounded"
          defaultValue=""
          onChange={(e) => onMove(file.id, e.target.value || null)}
        >
          <option value="">Move to…</option>
          <option value="">Root</option>
          {folders.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>

        {/* DOWNLOAD */}
        <button
          onClick={() => onDownload(file.storage_path)}
          className="text-blue-600 text-sm hover:underline"
        >
          Download
        </button>

        {/* DELETE */}
        <button
          onClick={() => {
            if (confirm("Delete this file?")) {
              onDelete(file.id, file.storage_path);
            }
          }}
          className="text-red-600 text-sm hover:underline"
        >
          Delete
        </button>

        {/* RENAME */}
        <button
          onClick={() => {
            const name = prompt("New file name", file.name);
            if (name && name !== file.name) {
              onRename(file.id, name);
            }
          }}
          className="text-sm text-blue-600 hover:underline"
        >
          Rename
        </button>

        {/* ✅ SHARE (ADDED) */}
        <button
          onClick={() => onShare(file.id)}
          className="text-sm text-green-600 hover:underline"
        >
          Share
        </button>
      </div>
    </div>
  );
}
