type Props = {
  folder: {
    id: string;
    name: string;
  };
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
};

export default function FolderItem({
  folder,
  onOpen,
  onDelete,
  onRename,
}: Props) {
  return (
    <div className="flex items-center justify-between border p-3 rounded">
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => onOpen(folder.id)}
      >
        📁 <span>{folder.name}</span>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => {
            const name = prompt("New folder name", folder.name);
            if (name && name !== folder.name) {
              onRename(folder.id, name);
            }
          }}
          className="text-blue-600 text-sm"
        >
          Rename
        </button>

        <button
          onClick={() => {
            if (confirm("Delete folder?")) {
              onDelete(folder.id);
            }
          }}
          className="text-red-600 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
