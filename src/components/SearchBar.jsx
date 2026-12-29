import React, { useState } from "react";
import { Search, MapPin } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [location, setLocation] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (onSearch) {
      onSearch(location.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input">
        <MapPin size={20} />

        <input
          type="text"
          placeholder="Enter location or parking area"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
      </div>

      <button type="submit" className="search-button">
        <Search size={18} />
        Search Parking
      </button>
    </form>
  );
}