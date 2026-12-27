
import { useSelector, useDispatch } from "react-redux";
import {
  removeCollection,
  clearCollection,
} from "../redux/features/collectionSlice";
import Navbar from "../components/Navbar";

const Collection = () => {
  const collectionData = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();

  const removeOutCollection = (item) => {
    dispatch(
      removeCollection({
        id: item.id,
        type: item.type,
      }),
    );
  };

  const clearCollectionData = () => {
    dispatch(clearCollection());
  };

  return (
    <>
      <Navbar />

      {collectionData.length === 0 ? (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
          <h1 className="text-xl md:text-2xl text-gray-500">
            No Collection
          </h1>
        </div>
      ) : (
        <>
          <div className="w-full py-3 px-5 flex justify-end">
            <button
              onClick={clearCollectionData}
              className="px-4 py-1.5 border border-gray-400 rounded cursor-pointer active:scale-95 active:bg-blue-700"
            >
              Clear
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5 pb-10 px-3">
            {collectionData.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                className="relative w-full aspect-[3/4] border border-gray-400 overflow-hidden rounded-lg"
              >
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
                    onClick={() => removeOutCollection(item)}
                    className="shrink-0 cursor-pointer active:scale-95 transition bg-red-700 hover:bg-red-800 px-2 py-1 rounded text-white text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Collection;
