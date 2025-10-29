import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-5xl font-bold mb-3">404</h1>
      <p className="mb-4 text-gray-600">Page not found</p>
      <Link to="/" className="text-blue-600 hover:underline">
        Go Home
      </Link>
    </div>
  );
}
