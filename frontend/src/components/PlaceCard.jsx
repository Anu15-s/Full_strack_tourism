import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { usePhotos } from "../photo";

// This component draws one tourism place card.
export default function PlaceCard({ place, isFavorite = false, onFavoriteChange }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const { photos, fallback } = usePhotos(place);

  // This hides the favorite message after two seconds.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  // This adds or removes the place from favorites.
  const toggleFavorite = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      if (isFavorite) {
        await api.delete("/api/favorites/" + place._id);
        setMessage("Removed from favorites");
      } else {
        await api.post("/api/favorites/" + place._id);
        setMessage("Saved to favorites");
      }
      onFavoriteChange?.(place._id, !isFavorite);
    } catch {
      setMessage("Could not update favorites");
    }
  };

  // This function replaces a broken image with the local placeholder.
  const showPlaceholder = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallback;
  };

  return (
    <article className="card">
      {/* This image area shows the place photo or a fallback. */}
      <div className="card-image-wrap">
        <Link to={"/places/" + place._id} aria-label={"View " + place.name}>
          <img
            className="card-image"
            src={photos[0]}
            alt={place.name}
            onError={showPlaceholder}
          />
        </Link>
        <span className={"category-badge category-" + place.category.toLowerCase()}>
          {place.category}
        </span>
        <button
          className={"heart-btn" + (isFavorite ? " selected" : "")}
          type="button"
          onClick={toggleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      {/* This text area gives a short preview of the place. */}
      <Link className="card-link" to={"/places/" + place._id}>
        <div className="body">
          <h3>{place.name}</h3>
          <p className="snippet">{place.description}</p>
          <span className="details-link">View Details</span>
        </div>
      </Link>
      {message && (
        <p className="toast" role="status">
          {message}
        </p>
      )}
    </article>
  );
}
