import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Collection from "./pages/Collection";
import { ToastContainer, Slide } from "react-toastify";
import NotFound from "./pages/NotFound";
const App = () => {
  return (
    <div className="min-h-screen w-full bg-gray-950 text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />
    </div>
  );
};

export default App;
