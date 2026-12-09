import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PlacePage from "./pages/PlacePage";
import JoinGuidePage from "./pages/JoinGuidePage";
import HomestayPage from "./pages/HomestayPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/place/:placeId" element={<PlacePage />} />
        <Route path="/join-guide" element={<JoinGuidePage />} />
        <Route path="/list-homestay" element={<HomestayPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}