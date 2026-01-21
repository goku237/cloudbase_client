type Crumb = {
  id: string;
  name: string;
};

type Props = {
  path: Crumb[];
  onNavigate: (id: string | null) => void;
};

export default function Breadcrumbs({ path, onNavigate }: Props) {
  return (
    <div className="mb-4 text-sm text-gray-600">
      <span
        className="cursor-pointer text-blue-600"
        onClick={() => onNavigate(null)}
      >
        My Folders
      </span>

      {path.map((folder, index) => (
        <span key={folder.id}>
          {" "}
          /{" "}
          <span
            className="cursor-pointer text-blue-600"
            onClick={() => onNavigate(folder.id)}
          >
            {folder.name}
          </span>
        </span>
      ))}
    </div>
  );
}
