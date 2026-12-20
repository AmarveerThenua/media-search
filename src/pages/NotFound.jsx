
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col justify-center items-center px-5 text-center">
      <h1 className="text-8xl md:text-9xl font-bold text-blue-500">
        404
      </h1>

      <h2 className="text-2xl md:text-4xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3 max-w-md">
        Oops! The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-7 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition active:scale-95"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
