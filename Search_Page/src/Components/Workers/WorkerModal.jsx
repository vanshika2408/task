// src/components/Workers/WorkerModal.jsx
import React from "react";
import { Star, MapPin, X } from "lucide-react";

export default function WorkerModal({ worker, onClose, onBookNow, onNegotiate }) {
  if (!worker) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Section */}
        <div className="p-5 border-b">
          <div className="flex items-center gap-4">
            <img
              src={worker.photo}
              alt={worker.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{worker.name}</h2>
              <p className="text-sm text-blue-600 font-medium">{worker.category}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-gray-700 font-medium">{worker.rating}</span>
                <span className="text-xs text-gray-400">({worker.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Body Section */}
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              <MapPin className="inline w-4 h-4 text-gray-400 mr-1" />
              {worker.distance} km away
            </span>
            <span className="font-medium text-green-600">{worker.status}</span>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            {worker.about ||
              `Experienced ${worker.category.toLowerCase()} with a proven record of
              reliable service. Available for urgent and scheduled work. Quick to
              respond and trusted by ${worker.reviews}+ customers.`}
          </p>

          <div className="bg-gray-100 rounded-xl p-3 text-sm text-gray-700">
            <p><strong>Base Price:</strong> ₹{worker.price} onwards</p>
            <p><strong>Availability:</strong> {worker.availability || "Mon–Sat, 9AM–6PM"}</p>
          </div>
        </div>

        {/* Footer Section */}
        <div className="flex gap-3 p-5 border-t">
          <button
            onClick={() => onNegotiate?.(worker)}
            className="flex-1 bg-gray-100 text-gray-700 text-sm rounded-lg py-2 hover:bg-gray-200"
          >
            Negotiate
          </button>
          <button
            onClick={() => onBookNow?.(worker)}
            className="flex-1 bg-blue-600 text-white text-sm rounded-lg py-2 hover:bg-blue-700"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
