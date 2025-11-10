// src/components/SortOptions/SortBar.jsx
import React from "react";
import { ArrowUpDown } from "lucide-react";

export default function SortBar({ sortBy, onSortChange }) {
  return (
    <div className="flex items-center justify-between bg-white shadow-sm rounded-xl p-3 mb-4">
      <div className="flex items-center gap-2 text-gray-700">
        <ArrowUpDown className="w-4 h-4 text-blue-600" />
        <span className="font-medium text-sm">Sort by:</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { value: "recommended", label: "Recommended" },
          { value: "priceLowHigh", label: "Price ↑" },
          { value: "priceHighLow", label: "Price ↓" },
          { value: "ratingHighLow", label: "Rating ↓" },
          { value: "distanceNearFar", label: "Distance ↑" },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className={`px-3 py-1 text-sm rounded-lg border transition-all ${
              sortBy === option.value
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
