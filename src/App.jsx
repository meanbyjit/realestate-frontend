import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import List from "./pages/List";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import RecentDeleted from "./pages/RecentDeleted";
// import Show from "./pages/Show";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/recent-deleted" element={<RecentDeleted />} />
        {/* <Route path="/show/:id" element={<Show />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
