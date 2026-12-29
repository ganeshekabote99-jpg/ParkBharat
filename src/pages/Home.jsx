
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  MapPin,
  ShieldCheck,
  Clock,
  Car,
  ArrowRight,
  ParkingCircle
} from "lucide-react";

import ParkingCard from "../components/ParkingCard";
import SearchBar from "../components/SearchBar";

const parkingLocations = [
  {
    id: 1,
    name: "MG Road Smart Parking",
    address: "MG Road, Bengaluru",
    type: "Covered",
    distance: "0.5 km",
    available: 18,
    total: 30,
    rating: 4.8,
    price: 50,
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800"
  },
  {
    id: 2,
    name: "Brigade Road Parking",
    address: "Brigade Road, Bengaluru",
    type: "Open",
    distance: "1.2 km",
    available: 12,
    total: 25,
    rating: 4.6,
    price: 40,
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800"
  },
  {
    id: 3,
    name: "Indiranagar Parking Hub",
    address: "Indiranagar, Bengaluru",
    type: "Covered",
    distance: "2.0 km",
    available: 20,
    total: 35,
    rating: 4.9,
    price: 60,
    image: "https://images.unsplash.com/photo-1593280405106-e438ebe93f5b?w=800"
  },
  {
    id: 4,
    name: "Koramangala Parking",
    address: "Koramangala, Bengaluru",
    type: "Open",
    distance: "2.5 km",
    available: 15,
    total: 28,
    rating: 4.5,
    price: 35,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800"
  },
  {
    id: 5,
    name: "Whitefield Parking Zone",
    address: "Whitefield, Bengaluru",
    type: "Covered",
    distance: "4.0 km",
    available: 22,
    total: 40,
    rating: 4.7,
    price: 45,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800"
  },
  {
    id: 6,
    name: "Electronic City Parking",
    address: "Electronic City, Bengaluru",
    type: "Open",
    distance: "5.0 km",
    available: 10,
    total: 20,
    rating: 4.4,
    price: 30,
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800"
  },
  {
    id: 7,
    name: "Jayanagar Parking Point",
    address: "Jayanagar, Bengaluru",
    type: "Covered",
    distance: "3.5 km",
    available: 16,
    total: 25,
    rating: 4.6,
    price: 40,
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800"
  },
  {
    id: 8,
    name: "Malleshwaram Parking",
    address: "Malleshwaram, Bengaluru",
    type: "Open",
    distance: "3.0 km",
    available: 14,
    total: 24,
    rating: 4.5,
    price: 35,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800"
  },
  {
    id: 9,
    name: "Hebbal Parking Centre",
    address: "Hebbal, Bengaluru",
    type: "Covered",
    distance: "6.0 km",
    available: 19,
    total: 32,
    rating: 4.7,
    price: 45,
    image: "https://images.unsplash.com/photo-1593280405106-e438ebe93f5b?w=800"
  },
  {
    id: 10,
    name: "Electronic City Phase 2",
    address: "Electronic City Phase 2, Bengaluru",
    type: "Open",
    distance: "6.5 km",
    available: 11,
    total: 22,
    rating: 4.3,
    price: 30,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800"
  },
  {
    id: 11,
    name: "HSR Layout Parking",
    address: "HSR Layout, Bengaluru",
    type: "Covered",
    distance: "4.5 km",
    available: 17,
    total: 30,
    rating: 4.8,
    price: 50,
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800"
  },
  {
    id: 12,
    name: "Yelahanka Parking Zone",
    address: "Yelahanka, Bengaluru",
    type: "Open",
    distance: "8.0 km",
    available: 21,
    total: 35,
    rating: 4.6,
    price: 35,
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800"
  }
];

export default function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // Search parking locations
  const filteredParking = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return parkingLocations;
    }

    return parkingLocations.filter(parking =>
      parking.name.toLowerCase().includes(keyword) ||
      parking.address.toLowerCase().includes(keyword) ||
      parking.type.toLowerCase().includes(keyword)
    );
  }, [search]);

  // Search function
  function handleSearch(value) {
    setSearch(value);

    document.getElementById("parking-list")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  // Open selected parking details
  function openParkingDetails(parking) {
    navigate("/parking-details", {
      state: {
        parking: parking
      }
    });
  }

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            SMART PARKING RESERVATION PLATFORM
          </span>

          <h1>
            Find Your Parking.
            <br />
            <span>Save Your Time.</span>
          </h1>

          <p>
            Discover nearby parking spaces, compare prices
            and reserve your parking spot easily with ParkBharat.
          </p>

          <SearchBar onSearch={handleSearch} />

          <div className="hero-benefits">
            <span>
              <ShieldCheck size={17} />
              Secure Booking
            </span>

            <span>
              <Clock size={17} />
              Save Time
            </span>

            <span>
              <MapPin size={17} />
              Easy Location
            </span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-car-card">

            <ParkingCircle size={75} />

            <h2>Park Smarter</h2>

            <p>
              Your parking journey starts here.
            </p>

          </div>

        </div>

      </section>

      {/* STATISTICS */}
      <section className="stats">

        <div>
          <h2>12+</h2>
          <p>Parking Locations</p>
        </div>

        <div>
          <h2>200+</h2>
          <p>Parking Spaces</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Easy Access</p>
        </div>

        <div>
          <h2>100%</h2>
          <p>Convenience</p>
        </div>

      </section>

      {/* PARKING LOCATIONS */}
      <section className="parking-section" id="parking-list">

        <div className="section-heading">

          <span>EXPLORE PARKING</span>

          <h2>Find Parking Near You</h2>

          <p>
            Choose from available parking spaces across Bengaluru.
          </p>

        </div>

        {search && (
          <div className="search-result-heading">

            <p>
              Search results for:
              <strong> {search}</strong>
            </p>

            <button onClick={() => setSearch("")}>
              Clear Search
            </button>

          </div>
        )}

        <div className="parking-grid">

          {filteredParking.length > 0 ? (

            filteredParking.map(parking => (

              <ParkingCard
                key={parking.id}
                parking={parking}
                onBook={() => openParkingDetails(parking)}
              />

            ))

          ) : (

            <div className="no-results">

              <MapPin size={35} />

              <h3>No parking locations found</h3>

              <p>
                Try searching for another location.
              </p>

              <button onClick={() => setSearch("")}>
                Show All Parking
              </button>

            </div>

          )}

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">

        <div className="section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>How ParkBharat Works</h2>

          <p>
            Book your parking space in just three steps.
          </p>

        </div>

        <div className="how-grid">

          <div className="how-card">

            <div className="how-icon">
              <MapPin size={30} />
            </div>

            <h3>1. Find Parking</h3>

            <p>
              Search for available parking spaces near your destination.
            </p>

          </div>

          <div className="how-card">

            <div className="how-icon">
              <Car size={30} />
            </div>

            <h3>2. Reserve Your Spot</h3>

            <p>
              Select your parking location, date, time and vehicle.
            </p>

          </div>

          <div className="how-card">

            <div className="how-icon">
              <ShieldCheck size={30} />
            </div>

            <h3>3. Confirm Booking</h3>

            <p>
              Review your booking and continue to the payment page.
            </p>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">

        <div className="about-content">

          <span>ABOUT PARKBHARAT</span>

          <h2>Making Parking Simple and Smart</h2>

          <p>
            ParkBharat is a smart parking reservation platform
            designed to help people discover parking locations,
            check availability and reserve spaces conveniently.
            Our goal is to reduce the time spent searching for
            parking and make urban travel easier.
          </p>

          <button
            onClick={() =>
              document.getElementById("parking-list")?.scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore Parking
            <ArrowRight size={17} />
          </button>

        </div>

      </section>

    </div>
  );
}
