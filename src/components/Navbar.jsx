import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full md:px-10 py-2 px-2 bg-(--c1) flex justify-between">
      <div>
        <Link to={"/"} className="md:font-bold text-2xl">
          Media Search
        </Link>
      </div>
      <div className="flex items-center text-lg gap-2 ">
        <Link
          to={"/"}
          className="px-3 py-1 border border-gray-400 rounded-lg active:bg-blue-700 active:scale-95 "
        >
          Search
        </Link>
        <Link
          to={"/collection"}
          className="px-3 py-1 border border-gray-400 rounded-lg active:bg-blue-700 active:scale-95 "
        >
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
