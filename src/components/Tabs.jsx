import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos", "GIFs"];

  const dispatch = useDispatch();
  const { query, activeTab } = useSelector((state) => state.search);

  return (
    <div className="md:p-10 py-5 px-5  gap-5 md:gap-10 flex justify-center ">
      {query.trim() !== "" &&
        tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => dispatch(setActiveTab(tab))}
            className={`${
              activeTab === tab ? "bg-blue-700" : "bg-gray-600"
            } transition-all px-5 py-2 rounded cursor-pointer uppercase active:scale-95`}
          >
            {tab}
          </button>
        ))}
    </div>
  );
};

export default Tabs;
