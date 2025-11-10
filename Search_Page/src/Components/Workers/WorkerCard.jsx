// src/components/Workers/WorkerCard.jsx
import React from "react";
import { Star, MapPin } from "lucide-react";

export default function WorkerCard({ worker, onViewProfile, onBookNow }) {
  const statusColors = {
    Online: "bg-green-500",
    Busy: "bg-red-500",
    Away: "bg-yellow-400",
    Offline: "bg-gray-400",
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col">
      {/* Image */}
      <img
        src={worker.photo}
        alt={worker.name}
        className="w-full h-40 object-cover rounded-xl mb-3"
      />

      {/* Name + Category */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{worker.name}</h3>
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
          {worker.category}
        </span>
      </div>

      {/* Rating + Reviews */}
      <div className="flex items-center gap-1 text-yellow-500 mb-1">
        <Star className="w-4 h-4 fill-yellow-500" />
        <span className="text-sm text-gray-700 font-medium">
          {worker.rating}
        </span>
        <span className="text-xs text-gray-400">({worker.reviews} reviews)</span>
      </div>

      {/* Price + Distance */}
      <div className="text-sm text-gray-600 flex justify-between mb-2">
        <span>₹{worker.price} onwards</span>
        <span className="flex items-center gap-1">
          <MapPin className="w-4 h-4 text-gray-400" />
          {worker.distance} km
        </span>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`w-2.5 h-2.5 rounded-full ${statusColors[worker.status]}`}
        ></span>
        <span className="text-xs text-gray-500">{worker.status}</span>
      </div>

      {/* Buttons */}
      <div className="mt-auto flex gap-2">
        <button
          onClick={() => onViewProfile?.(worker)}
          className="flex-1 bg-gray-100 text-gray-700 text-sm rounded-lg py-2 hover:bg-gray-200"
        >
          View Profile
        </button>
        <button
          onClick={() => onBookNow?.(worker)}
          className="flex-1 bg-blue-600 text-white text-sm rounded-lg py-2 hover:bg-blue-700"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
