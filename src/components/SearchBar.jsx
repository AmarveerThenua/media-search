import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
const SearchBar = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };
  const { pathname } = useLocation();

  return (
    <>
      <div className="flex items-center justify-between gap-10 md:px-10 md:py-5 px-3 py-5  bg-[#1C2541]">
        <form
          className="flex-1  flex md:gap-5 gap-2"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <input
            required
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
            type="text"
            className="w-full border border-gray-500 px-10 py-2 outline-none rounded-xl"
            placeholder="Search Anything..."
          />
          <button className="border border-gray-500 px-5 py-2 rounded-xl active:scale-95 cursor-pointer active:bg-blue-700  ">
            Search
          </button>
        </form>
      </div>
    </>
  );
};

export default SearchBar;
