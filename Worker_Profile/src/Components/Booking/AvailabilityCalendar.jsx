import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function AvailabilityCalendar({ availabilityByDate, value, onChange }) {
  // Custom tile coloring based on date availability
  const tileClassName = ({ date, view }) => {
    if (view !== "month") return "";
    const key = date.toISOString().slice(0, 10);
    const status = availabilityByDate[key];

    if (status === "available") return "bg-green-100 text-green-700 font-medium rounded-lg";
    if (status === "partial") return "bg-yellow-100 text-yellow-700 font-medium rounded-lg";
    if (status === "unavailable") return "bg-gray-100 text-gray-400 rounded-lg";
    return "";
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Select Date
      </label>
      <Calendar
        onChange={onChange}
        value={value}
        minDate={new Date()}
        maxDate={new Date(new Date().setDate(new Date().getDate() + 6))}
        tileClassName={tileClassName}
      />
      <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 bg-green-200 rounded"></span> Available
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 bg-yellow-200 rounded"></span> Partially
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 bg-gray-200 rounded"></span> Unavailable
        </span>
      </div>
    </div>
  );
}
