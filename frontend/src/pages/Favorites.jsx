import { useEffect, useState } from "react";
import api from "../api";
import PlaceCard from "../components/PlaceCard";

// This page shows the places saved by the logged-in user.
export default function Favorites() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // This effect loads favorite places when the page opens.
  useEffect(() => {
    api
      .get("/api/favorites")
      .then((res) => {
        setPlaces(res.data);
        setError("");
      })
      .catch(() => {
        setPlaces([]);
        setError("Could not load favorites. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  // This function removes one place and reloads the favorite list.
  const remove = async (id) => {
    try {
      await api.delete("/api/favorites/" + id);
      const res = await api.get("/api/favorites");
      setPlaces(res.data);
      setError("");
    } catch {
      setError("Could not remove this favorite. Please try again.");
    }
  };

  return (
    <section className="favorites-page">
      {/* This heading introduces the saved places page. */}
      <div className="page-heading">
        <span className="section-label">Your saved trips</span>
        <h1>My Favorites</h1>
        <p>Keep your favorite Hubballi-Dharwad destinations in one place.</p>
      </div>

      {/* This area shows loading, errors, empty results, or favorites. */}
      <div aria-live="polite">
        {loading && (
          <div className="status-message loading-state" role="status">
            <span className="spinner" aria-hidden="true"></span>
            <span>Loading favorites...</span>
          </div>
        )}
        {!loading && error && <p className="error-message">{error}</p>}
        {!loading && !error && places.length === 0 && (
          <p className="status-message empty-state">
            <span aria-hidden="true">💛</span>
            No favorites yet. Explore places to add one.
          </p>
        )}
        {!loading && places.length > 0 && (
          <div className="grid favorites-grid">
            {places.map((p) => (
              <div className="favorite-card" key={p._id}>
                <PlaceCard
                  place={p}
                  isFavorite={true}
                  onFavoriteChange={(id, isFavorite) => {
                    if (!isFavorite) setPlaces((oldPlaces) => oldPlaces.filter((item) => item._id !== id));
                  }}
                />
                <button
                  className="btn remove-btn"
                  type="button"
                  onClick={() => remove(p._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}