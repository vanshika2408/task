import React from "react";

export default function TimeSlots({ slots = [], selected, onSelect }) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-gray-700">
        Available Time Slots
      </h4>

      {slots.length === 0 ? (
        <p className="text-sm text-gray-500">No slots available for this day.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {slots.map((slot) => {
            const isSelected = selected === slot.id;
            const isBooked = slot.status === "booked";
            const isBreak = slot.status === "break";
            const isAvailable = slot.status === "available";

            return (
              <button
                key={slot.id}
                onClick={() => isAvailable && onSelect(slot.id)}
                disabled={!isAvailable}
                className={`p-2 rounded-lg border text-sm font-medium transition
                  ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"}
                  ${
                    isBooked
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : isBreak
                      ? "bg-yellow-50 text-yellow-700 cursor-not-allowed"
                      : "hover:border-blue-400"
                  }`}
              >
                {slot.label}{" "}
                {isBooked
                  ? "❌"
                  : isBreak
                  ? "⏸️"
                  : isAvailable
                  ? "✅"
                  : ""}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
