import { Routes, Route } from "react-router-dom";

import FeedPage from "./pages/FeedPage";
import PostDetailPage from "./pages/PostDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<FeedPage />} />

      <Route path="/post/:id" element={<PostDetailPage />} />
    </Routes>
  );
}

export default App;
