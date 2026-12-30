import { useSelector, useDispatch } from "react-redux";
import { fetchPhotos, fetchGIFs, fetchVideos } from "../api/mediaAPI";
import { useEffect } from "react";
import {
  setResults,
  setError,
  setLoading,
} from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const { query, activeTab, result, loading, error } = useSelector(
    (store) => store.search,
  );

  const dispatch = useDispatch();

  useEffect(() => {
    async function getMedia() {
      if (!query.trim()) return;

      let data = [];

      try {
        dispatch(setLoading());
        
        if (activeTab === "GIFs") {
          const res = await fetchGIFs(query);

          data = res.map((item) => ({
            id: item.id,
            type: "GIF",
            title: item.title || "GIF",
            thumbnail: item.embed_url,
            src: item.images.downsized_large,
            url: item.url,
          }));
        }

        if (activeTab === "photos") {
          const res = await fetchPhotos(query);

          data = res.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description || "Photo",
            thumbnail: item.urls.thumb,
            src: item.urls.regular,
            url: item.links.html,
          }));
        }

        if (activeTab === "videos") {
          const res = await fetchVideos(query);

          data = res.map((item) => ({
            id: item.id,
            type: "video",
            title: item.description || "Video",
            thumbnail: item.videos.medium.thumbnail,
            src: item.videos.medium.url,
            url: item.pageURL,
          }));
        }


      } catch (err) {
        dispatch(setError(err.message || "Something went wrong"));
      }

      dispatch(setResults(data));
    }

    getMedia();
  }, [activeTab, query, dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-gray-500 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-60 flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }
  if (!result || result.length === 0) {
    return (
      <div className="min-h-60 flex flex-col items-center justify-center text-gray-500">
        <h2 className="text-xl font-semibold">No results found</h2>
        <p className="text-sm mt-2">Search anything to explore photos, GIFs and videos!</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5 pb-10 px-3">
      {result.map((item) => (
        <ResultCard key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  );
};

export default ResultGrid;