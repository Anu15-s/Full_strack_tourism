import { useEffect, useState } from "react";
import api from "../api";
import PlaceCard from "../components/PlaceCard";
import { useAuth } from "../context/AuthContext";

// These are the category choices shown on the places page.
const categories = [
  { name: "All", emoji: "🌍" },
  { name: "Temple", emoji: "🛕" },
  { name: "Food", emoji: "🍲" },
  { name: "Park", emoji: "🌳" },
  { name: "Shopping", emoji: "🛍️" },
];

// This page loads places and lets the user search and filter them.
export default function Home() {
  const { user } = useAuth();
  const [places, setPlaces] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("az");
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // This effect loads places whenever the search or category changes.
  useEffect(() => {
    api
      .get("/api/places", { params: { category, search } })
      .then((res) => {
        setPlaces(res.data);
        setError("");
      })
      .catch(() => {
        setPlaces([]);
        setError("Could not load places. Please check the server and try again.");
      })
      .finally(() => setLoading(false));
  }, [category, search]);

  // This loads saved places so hearts show the correct state.
  useEffect(() => {
    if (!user) return;

    api
      .get("/api/favorites")
      .then((res) => {
        setFavoriteIds(new Set(res.data.map((place) => place._id)));
      })
      .catch(() => setFavoriteIds(new Set()));
  }, [user]);

  // This hides old favorite data after logout.
  const shownFavoriteIds = user ? favoriteIds : new Set();

  // This updates one heart after a favorite request succeeds.
  const updateFavorite = (id, isFavorite) => {
    setFavoriteIds((oldIds) => {
      const nextIds = new Set(oldIds);
      if (isFavorite) nextIds.add(id);
      else nextIds.delete(id);
      return nextIds;
    });
  };

  // This sorts a copy of the places without changing the API result.
  const sortedPlaces = [...places].sort((first, second) => {
    if (sortOrder === "za") return second.name.localeCompare(first.name);
    return first.name.localeCompare(second.name);
  });

  // This function starts loading when the user chooses a category.
  const chooseCategory = (newCategory) => {
    setLoading(true);
    setError("");
    setCategory(newCategory);
  };

  // This function starts loading when the user types a search word.
  const changeSearch = (event) => {
    setLoading(true);
    setError("");
    setSearch(event.target.value);
  };

  return (
    <div className="home-page">
      {/* This section introduces the tourism guide. */}
      <div className="hero">
        <div className="hero-content">
          <span className="hero-label">Explore Karnataka's twin cities</span>
          <h1>Discover Hubballi-Dharwad</h1>
          <p>Find temples, peaceful parks, local markets and memorable places.</p>
          <label className="search-wrap">
            <span className="search-icon">Search</span>
            <input
              className="search"
              type="search"
              placeholder="Search places..."
              value={search}
              onChange={changeSearch}
            />
          </label>
        </div>
      </div>

      {/* This section lets the user filter places by category. */}
      <section className="places-section">
        <div className="section-heading">
          <div>
            <span className="section-label">Places to explore</span>
            <h2>Popular destinations</h2>
          </div>
          <div className="home-tools">
            {!loading && !error && (
              <p className="count">{places.length} places found</p>
            )}
            <label className="sort-label">
              Sort by
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </label>
          </div>
        </div>
        <div className="cats" aria-label="Place categories">
        {categories.map((categoryItem) => (
          <button
            key={categoryItem.name}
            type="button"
            className={
              "category-" +
              categoryItem.name.toLowerCase() +
              (categoryItem.name === category ? " active" : "")
            }
            onClick={() => chooseCategory(categoryItem.name)}
          >
            <span aria-hidden="true">{categoryItem.emoji}</span>{" "}
            {categoryItem.name}
          </button>
        ))}
        </div>

        {/* This area shows loading, errors, empty results, or place cards. */}
        <div aria-live="polite">
          {loading && (
            <div className="status-message loading-state" role="status">
              <span className="spinner" aria-hidden="true"></span>
              <span>Loading...</span>
            </div>
          )}
          {!loading && error && <p className="error-message">{error}</p>}
          {!loading && !error && places.length === 0 && (
            <p className="status-message empty-state">
              <span aria-hidden="true">😊</span>
              No places found. Try another search!
            </p>
          )}
          {!loading && !error && places.length > 0 && (
          <div className="grid">
            {sortedPlaces.map((p) => (
              <PlaceCard
                key={p._id}
                place={p}
                isFavorite={shownFavoriteIds.has(p._id)}
                onFavoriteChange={updateFavorite}
              />
            ))}
          </div>
          )}
        </div>
      </section>
    </div>
  );
}