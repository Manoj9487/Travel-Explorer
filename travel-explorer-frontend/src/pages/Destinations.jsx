
import { useEffect, useState } from "react";
import api from "../services/api";
import DestinationCard from "../Components/DestinationCard";
import { Link } from "react-router-dom";

function Destinations() {

  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getDestinations();
  }, []);

  async function getDestinations() {
    try {
      const response = await api.get(
        "/destinations"
      );

      setDestinations(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  // DELETE DESTINATION
  async function deleteDestination(id) {
    try {
      await api.delete(
        `/destinations/${id}`
      );

      setDestinations(
        destinations.filter(
          destination =>
            destination.id !== id
        )
      );

    } catch (error) {
      console.log(error);
    }
  }

  // SEARCH, CATEGORY AND BUDGET FILTER
  const filteredDestinations = destinations.filter(
    destination => {

      const searchMatch =
        destination.name?.toLowerCase().includes(
          search.toLowerCase()
        );

      const categoryMatch =
        category === "All" ||
        destination.category === category;

      const budgetMatch =
        budget === "All" ||
        destination.budget === budget;

      return (
        searchMatch &&
        categoryMatch &&
        budgetMatch
      );
    }
  );

  // SORT DESTINATIONS BY RATING
  const finalDestinations = [...filteredDestinations].sort(
    (a, b) => {

      if (sort === "high") {
        return Number(b.rating) - Number(a.rating);
      }

      if (sort === "low") {
        return Number(a.rating) - Number(b.rating);
      }

      return 0;
    }
  );

  return (
    <>
      <h1>Popular Destinations</h1>

      <Link
        to="/add-destination"
        className="add-btn"
      >
        Add Destination
      </Link>

      {/* FILTERS */}
      <div className="filters">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search Destination"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* CATEGORY FILTER */}
        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>All</option>
          <option>Beach</option>
          <option>Hill Station</option>
          <option>Adventure</option>
        </select>

        {/* BUDGET FILTER */}
        <select
          value={budget}
          onChange={(e) =>
            setBudget(e.target.value)
          }
        >
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        {/* SORT BY RATING */}
        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">
            Sort Rating
          </option>

          <option value="high">
            High To Low
          </option>

          <option value="low">
            Low To High
          </option>
        </select>

      </div>

      {/* DESTINATION CARDS */}
      <div className="destinations">

        {finalDestinations.length > 0 ? (

          finalDestinations.map(
            destination => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                Ondelete={deleteDestination}
              />
            )
          )

        ) : (

          <p>No destinations found.</p>

        )}

      </div>
    </>
  );
}

export default Destinations;
