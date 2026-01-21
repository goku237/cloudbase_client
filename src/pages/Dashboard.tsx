import { useEffect, useState } from "react";
import {
  getFolders,
  createFolder,
  deleteFolder,
  getFolderPath,
  renameFolder,
} from "../services/folders";
import FolderItem from "../components/FolderItem";
import Breadcrumbs from "../components/Breadcrumbs";
import {
  uploadFile,
  getFiles,
  downloadFile,
  deleteFile,
  renameFile,
  moveFile,
} from "../services/files";
import FileItem from "../components/FileItem";

// ✅ SHARE SERVICE (ADDED)
import { createShare } from "../services/shares";

type Folder = {
  id: string;
  name: string;
};

export default function Dashboard() {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [parentId, setParentId] = useState<string | null>(null);
  const [newFolder, setNewFolder] = useState("");
  const [breadcrumbs, setBreadcrumbs] = useState<Folder[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  async function loadContent() {
    const folderData = await getFolders(parentId);
    setFolders(folderData);

    const fileData = await getFiles(parentId);
    setFiles(fileData);

    if (parentId) {
      const path = await getFolderPath(parentId);
      setBreadcrumbs(path);
    } else {
      setBreadcrumbs([]);
    }
  }

  useEffect(() => {
    loadContent();
  }, [parentId]);

  async function handleCreate() {
    if (!newFolder.trim()) return;
    await createFolder(newFolder, parentId);
    setNewFolder("");
    loadContent();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete folder?")) return;
    await deleteFolder(id);
    loadContent();
  }

  // ✅ SHARE HANDLER (ADDED)
  async function handleShare(fileId: string) {
    const email = prompt("Share with (email):");
    if (!email) return;

    const role = prompt("Role (viewer/editor):", "viewer") as
      | "viewer"
      | "editor"
      | null;

    if (!role) return;

    try {
      await createShare({
        resourceType: "file",
        resourceId: fileId,
        email,
        role,
      });
      alert("File shared successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to share file");
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-1">My Folders</h1>
      <p className="text-gray-500 mb-4">
        Organize your files using folders
      </p>

      {/* Breadcrumbs */}
      <Breadcrumbs path={breadcrumbs} onNavigate={setParentId} />

      {/* Create folder */}
      <div className="flex gap-2 mb-4">
        <input
          value={newFolder}
          onChange={(e) => setNewFolder(e.target.value)}
          placeholder="Folder name"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={handleCreate}
          className="bg-black text-white px-4 rounded"
        >
          Create
        </button>
      </div>

      {/* Upload file */}
      <div className="mb-6 flex items-center gap-3">
        <input
          type="file"
          onChange={(e) => {
            if (!e.target.files?.[0]) return;
            setSelectedFile(e.target.files[0]);
          }}
        />

        <button
          disabled={!selectedFile || uploading}
          onClick={async () => {
            if (!selectedFile) return;
            setUploading(true);
            await uploadFile(selectedFile, parentId);
            setSelectedFile(null);
            setUploading(false);
            loadContent();
          }}
          className="bg-black text-white px-4 py-1 rounded disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {/* Folder list */}
      {folders.length === 0 ? (
        <p className="text-gray-500">No folders here</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {folders.map((folder) => (
            <FolderItem
              key={folder.id}
              folder={folder}
              onOpen={setParentId}
              onDelete={handleDelete}
              onRename={async (id, name) => {
                await renameFolder(id, name);
                loadContent();
              }}
            />
          ))}
        </div>
      )}

      {/* Files list */}
      {files.length > 0 && (
        <>
          <h2 className="text-lg font-medium mb-2">Files</h2>
          <div className="grid gap-3">
            {files.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                folders={folders}
                onDownload={downloadFile}
                onDelete={async (id, path) => {
                  await deleteFile(id, path);
                  loadContent();
                }}
                onRename={async (id, name) => {
                  await renameFile(id, name);
                  loadContent();
                }}
                onMove={async (id, folderId) => {
                  await moveFile(id, folderId);
                  loadContent();
                }}
                // ✅ SHARE PASSED
                onShare={handleShare}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
