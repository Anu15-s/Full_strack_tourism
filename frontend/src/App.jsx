import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import PlaceDetails from "./pages/PlaceDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";

// This component chooses which page to show for each address.
export default function App() {
  return (
    <div className="app-shell">
      {/* This bar stays at the top of every page. */}
      <Navbar />
      <main className="container">
        {/* These routes keep the existing page URLs and login protection. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
        </Routes>
        <footer className="footer">
          Hubballi-Dharwad Tourism Guide - Educational project
        </footer>
      </main>
    </div>
  );
}