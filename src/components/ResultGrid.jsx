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
        if (activeTab === "GIFs") {
          const res = await fetchGIFs(query);
          console.log(res);
          data = res.map((item) => ({
            id: item.id,
            type: "GIF",
            title: item.title || "GIF",
            thumbnail: item.embed_url,
            src: item.images.downsized_large,
            url: item.url,
          }));
        }
      } catch (err) {
        dispatch(setError(err));
      }
      dispatch(setResults(data));
    }
    getMedia();
  }, [activeTab, query]);
  if (loading)
    return (
      <div className=" min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-gray-500 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  if (loading) return <h1>Loading...</h1>;
  return (
    <div className="flex justify-evenly flex-wrap lg:gap-7 gap-1 md:2 pb-10 px-2 ">
      {result.map((item) => (
        <ResultCard key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  );
};

export default ResultGrid;
