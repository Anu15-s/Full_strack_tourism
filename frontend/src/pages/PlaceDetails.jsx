import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { usePhotos } from "../photo";

// This page shows all information about one tourism place.
export default function PlaceDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [place, setPlace] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [photoState, setPhotoState] = useState({ id: "", index: 0 });
  const { photos, fallback } = usePhotos(place || { name: "" });
  const selectedPhoto = photoState.id === id ? photoState.index : 0;

  // This effect loads the selected place from the backend.
  useEffect(() => {
    api
      .get("/api/places/" + id)
      .then((res) => {
        setPlace(res.data);
        setError("");
      })
      .catch(() => {
        setPlace(null);
        setError("Could not load this place. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  // This function saves the place when the user is logged in.
  const saveFavorite = async () => {
    if (!user) return navigate("/login");

    try {
      await api.post("/api/favorites/" + id);
      setMsg("Saved to favorites!");
    } catch {
      setMsg("Could not save. Try again.");
    }
  };

  // This copies the current page address for sharing.
  const sharePage = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(window.location.href);
      setMsg("Page link copied!");
    } catch {
      setMsg("Could not copy the link.");
    }
  };

  // This hides short action messages after two seconds.
  useEffect(() => {
    if (!msg) return;
    const timer = setTimeout(() => setMsg(""), 2000);
    return () => clearTimeout(timer);
  }, [msg]);

  // This function replaces a broken image with the local placeholder.
  const showPlaceholder = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallback;
  };

  if (loading) {
    return (
      <div className="status-message loading-state" role="status">
        <span className="spinner" aria-hidden="true"></span>
        <span>Loading...</span>
      </div>
    );
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <article className="detail">
      {/* This area displays the main place photo. */}
      <div className="detail-image-wrap">
        <img
          className="main-img"
          src={photos[selectedPhoto]}
          alt={place.name}
          onError={showPlaceholder}
        />
        <span
          className={
            "category-badge category-" + place.category.toLowerCase()
          }
        >
          {place.category}
        </span>
      </div>

      {/* This area displays the place information and actions. */}
      <div className="detail-content">
        <span className="section-label">Tourism destination</span>
        <h1>{place.name}</h1>
        <p className="desc">{place.description}</p>

        <div className="facts">
          <div>
            <b>Timings</b>
            <span>{place.timings || "Timings are not available."}</span>
          </div>
          <div>
            <b>Category</b>
            <span>{place.category}</span>
          </div>
        </div>

        <div className="detail-actions">
          {place.mapLink && (
            <a
              className="btn"
              href={place.mapLink}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          )}
          <button className="btn btn-alt" onClick={saveFavorite}>
            Save to Favorites
          </button>
          <button className="btn btn-outline" type="button" onClick={sharePage}>
            Share
          </button>
          <button className="btn btn-outline" type="button" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
        {msg && <p className="message">{msg}</p>}
      </div>

      {/* These buttons change the large photo. */}
      <section className="gallery">
        <h2>Photo Gallery</h2>
        <div className="gallery-grid">
          {photos.slice(1).map((image, index) => (
            <button
              className={"thumbnail" + (selectedPhoto === index + 1 ? " active" : "")}
              type="button"
              key={image}
              onClick={() => setPhotoState({ id, index: index + 1 })}
              aria-label={"Show photo " + (index + 2)}
            >
              <img
                src={image}
                alt={place.name + " photo " + (index + 2)}
                onError={showPlaceholder}
              />
            </button>
          ))}
        </div>
      </section>
    </article>
  );
}
