import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-black/80 text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/dashboard" className="text-lg font-semibold">
          ☁ Cloud Media
        </Link>

        <div className="space-x-6 text-sm">
          {user ? (
            <>
              <Link className="hover:text-gray-300" to="/media">
                Media
              </Link>
              <Link className="hover:text-gray-300" to="/upload">
                Upload
              </Link>
              <button
                onClick={logout}
                className="text-red-400 hover:text-red-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
