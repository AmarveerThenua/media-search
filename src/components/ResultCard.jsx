import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";
const ResultCard = ({ item }) => {
  const dispatch = useDispatch();
  const addInCollection = (item) => {
    dispatch(addCollection(item));
  };

  return (
    <div className="relative my-2  card sm:h-60 sm:w-45  md:h-60 md:w-60 lg:h-75 lg:w-55 xl:h-90 xl:w-72 h-45 w-30 border border-gray-400 overflow-hidden">
      <div className="h-full">
        {item.type === "photo" && (
          <img
            loading="lazy"
            decoding="async"
            className="h-full  w-full  object-cover"
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === "video" && (
          <video
            className="h-full w-full object-cover"
            src={item.src}
            poster={item.thumbnail}
            preload="none"
            muted
            loop
            autoPlay
          />
        )}

        {item.type === "GIF" && (
          <img
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            src={item.src.url}
            alt={item.title}
          />
        )}
      </div>

      <div className="absolute bottom-0 w-full h-9 overflow-hidden flex items-end py-1 justify-between  px-2">
        <h1 className="text-white truncate">
          {" "}
          {item.type == "GIF" ? "GIF" : item.title}
        </h1>
        <button
          onClick={() => {
            addInCollection(item);
          }}
          className="z-50 cursor-pointer active:scale-95 transition bg-blue-700 md:px-5 md:py-1 px-1 rounded text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
