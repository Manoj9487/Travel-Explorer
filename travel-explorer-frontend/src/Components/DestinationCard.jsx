
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";

function DestinationCard({ destination, Ondelete }) {

  const dispatch = useDispatch();

  const handleFavorite = () => {
    dispatch(addFavorite(destination));
    alert("Destination added to favorites!");
  };

  return (
    <div className="card">

      <img
        src={destination.image}
        alt={destination.name}
      />

      <h3>{destination.name}</h3>

      <p>{destination.country}</p>

      <p>{destination.category}</p>

      <p>⭐ {destination.rating}</p>

      <div className="card-actions">

        <Link
          className="view-btn"
          to={`/destinations/${destination.id}`}
        >
          View
        </Link>

        <Link
          className="edit-btn"
          to={`/edit-destination/${destination.id}`}
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => Ondelete(destination.id)}
        >
          Delete
        </button>

        <button
          className="favorite-btn"
          onClick={handleFavorite}
        >
          Favorite
        </button>

      </div>
    </div>
  );
}

export default DestinationCard;
