import React, { useState, useMemo } from "react";
import Header from "../Components/Header/Header";
import FilterSidebar from "../Components/Filters/FilterSidebar";
import WorkerCard from "../Components/Workers/WorkerCard";
import WorkerModal from "../Components/Workers/WorkerModal";
import SortBar from "../Components/SortOptions/SortBar";
import mockWorkers from "../data/mockWorkers";

export default function WorkerDiscoveryPage() {
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedWorker, setSelectedWorker] = useState(null);

  // Filtering logic (optional: to be enhanced later)
  const filteredWorkers = useMemo(() => {
    let filtered = [...mockWorkers];

    // Example: filter by rating
    if (filters.minRating) {
      filtered = filtered.filter((w) => w.rating >= filters.minRating);
    }

    // Example: availability filter
    if (filters.availability === "Available Now") {
      filtered = filtered.filter((w) => w.status === "Online");
    }

    return filtered;
  }, [filters]);

  // Sorting logic
  const sortedWorkers = useMemo(() => {
    let sorted = [...filteredWorkers];
    switch (sortBy) {
      case "priceLowHigh":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "priceHighLow":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "ratingHighLow":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "distanceNearFar":
        sorted.sort((a, b) => a.distance - b.distance);
        break;
      default:
        // Recommended = highest rating * lowest distance
        sorted.sort((a, b) => b.rating / a.distance - a.rating / b.distance);
    }
    return sorted;
  }, [filteredWorkers, sortBy]);

  const handleBookNow = (worker) => {
    alert(`Booking ${worker.name}`);
  };

  const handleNegotiate = (worker) => {
    alert(`Negotiating with ${worker.name}`);
  };

  const handleViewProfile = (worker) => {
    setSelectedWorker(worker);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex flex-col sm:flex-row gap-4 p-4">
        {/* Sidebar */}
        <FilterSidebar onFilterChange={setFilters} />

        {/* Main Content */}
        <div className="flex-1">
          {/* Sort Bar */}
          <SortBar sortBy={sortBy} onSortChange={setSortBy} />

          {/* Worker Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedWorkers.map((worker) => (
              <WorkerCard
                key={worker.id}
                worker={worker}
                onBookNow={handleBookNow}
                onViewProfile={handleViewProfile}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Worker Modal */}
      <WorkerModal
        worker={selectedWorker}
        onClose={() => setSelectedWorker(null)}
        onBookNow={handleBookNow}
        onNegotiate={handleNegotiate}
      />
    </div>
  );
}
