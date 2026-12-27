import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addInCollection = (item) => {
    dispatch(addCollection(item));
  };

  return (
    <div className="relative w-full aspect-[3/4] border border-gray-400 overflow-hidden rounded-lg group">
      <div className="h-full w-full">
        {item.type === "photo" && (
          <img
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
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
            playsInline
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

      <div className="absolute bottom-0 left-0 w-full min-h-12 flex items-center justify-between gap-2 px-2 py-2 bg-black/50">
        <h1 className="text-white truncate text-sm">
          {item.type === "GIF" ? "GIF" : item.title}
        </h1>

        <button
          onClick={() => addInCollection(item)}
          className="shrink-0 cursor-pointer active:scale-95 transition bg-blue-700 hover:bg-blue-800 px-3 py-1 rounded text-white text-sm"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;