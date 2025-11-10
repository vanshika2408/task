// src/components/Filters/FilterSidebar.jsx
import React, { useState } from "react";
import Checkbox from "../UI/Checkbox";
import Slider from "../UI/Slider";

export default function FilterSidebar({ onFilterChange }) {
  // State management
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([200, 2000]);
  const [rating, setRating] = useState("all");
  const [availability, setAvailability] = useState("");
  const [distance, setDistance] = useState(5);

  // Update filters whenever something changes
  const updateFilters = (updates) => {
    const newFilters = {
      selectedCategories,
      priceRange,
      rating,
      availability,
      distance,
      ...updates,
    };
    onFilterChange?.(newFilters);
  };

  const toggleCategory = (category) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
    updateFilters({ selectedCategories: updated });
  };

  return (
    <aside className="w-full sm:w-64 bg-white rounded-xl shadow-md p-4 space-y-6 h-fit sticky top-20">
      <h2 className="text-lg font-semibold text-gray-700">Filters</h2>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-2">Categories</h3>
        {["Electrician", "Plumber", "Carpenter"].map((cat) => (
          <Checkbox
            key={cat}
            label={cat}
            checked={selectedCategories.includes(cat)}
            onChange={() => toggleCategory(cat)}
          />
        ))}
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-2">Price Range (₹)</h3>
        <Slider
          min={200}
          max={2000}
          step={50}
          value={priceRange}
          onChange={(val) => {
            setPriceRange(val);
            updateFilters({ priceRange: val });
          }}
        />
        <div className="text-sm text-gray-500 mt-1">
          ₹{priceRange[0]} – ₹{priceRange[1]}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-2">Rating</h3>
        {[
          { label: "4+ stars", value: "4" },
          { label: "3+ stars", value: "3" },
          { label: "All", value: "all" },
        ].map((r) => (
          <label key={r.value} className="flex items-center space-x-2 text-sm text-gray-600">
            <input
              type="radio"
              name="rating"
              value={r.value}
              checked={rating === r.value}
              onChange={(e) => {
                setRating(e.target.value);
                updateFilters({ rating: e.target.value });
              }}
            />
            <span>{r.label}</span>
          </label>
        ))}
      </div>

      {/* Availability Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-2">Availability</h3>
        {["Available Now", "Today", "Tomorrow", "This Week"].map((option) => (
          <Checkbox
            key={option}
            label={option}
            checked={availability === option}
            onChange={() => {
              const newAvailability = availability === option ? "" : option;
              setAvailability(newAvailability);
              updateFilters({ availability: newAvailability });
            }}
          />
        ))}
      </div>

      {/* Distance Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-600 mb-2">Distance</h3>
        <select
          value={distance}
          onChange={(e) => {
            const val = Number(e.target.value);
            setDistance(val);
            updateFilters({ distance: val });
          }}
          className="w-full text-sm bg-gray-100 rounded-md px-3 py-2 outline-none"
        >
          <option value={2}>Within 2 km</option>
          <option value={5}>Within 5 km</option>
          <option value={10}>Within 10 km</option>
        </select>
      </div>
    </aside>
  );
}
