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
      <div className="w-full py-2 px-5 flex justify-end">
        <button
          onClick={() => clearCollectionData()}
          className="px-3 py-1 border border-gray-400 rounded cursor-pointer active:scale-95 active:bg-blue-700 "
        >
          Clear
        </button>
      </div>
      <div className="flex justify-evenly flex-wrap lg:gap-7 gap-1 md:2 pb-10 px-2 ">
        {collectionData.length == 0 && (
          <div className="h-screen w=full flex justify-center items-center">
            <h1>No Collection</h1>
          </div>
        )}
        {collectionData.map((item) => (
          <div
            key={item.id}
            className="relative my-2  card sm:h-60 sm:w-45  md:h-60 md:w-60 lg:h-75 lg:w-55 xl:h-90 xl:w-72 h-45 w-30 border border-gray-400 overflow-hidden"
          >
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
                  removeOutCollection(item);
                }}
                className="z-50 cursor-pointer active:scale-95 transition bg-red-700 md:px-2 md:py-1 px-1 rounded text-white"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Collection;
