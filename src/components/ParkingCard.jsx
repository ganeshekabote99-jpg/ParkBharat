import React from "react";
import { MapPin, Star, Navigation, Car, ArrowRight } from "lucide-react";

export default function ParkingCard({ parking, onBook }) {
  return (
    <article className="parking-card">
      <div className="parking-image">
        <img
          src={parking.image}
          alt={parking.name}
          loading="lazy"
        />
        <span className="parking-type">{parking.type}</span>
        <span className="availability-badge">
          {parking.available} available
        </span>
      </div>

      <div className="parking-details">
        <div className="parking-title-row">
          <h3>{parking.name}</h3>
          <span className="rating">
            <Star size={14} fill="currentColor" />
            {parking.rating}
          </span>
        </div>

        <p className="parking-address">
          <MapPin size={15} />
          {parking.address}
        </p>

        <div className="parking-meta">
          <span><Navigation size={15} /> {parking.distance}</span>
          <span><Car size={15} /> {parking.available}/{parking.total} free</span>
        </div>

        <div className="parking-footer">
          <div className="price">
            <strong>₹{parking.price}</strong>
            <small>/ hour</small>
          </div>

          <button
            className="book-button"
            disabled={parking.available <= 0}
            onClick={() => onBook(parking)}
          >
            Reserve <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}