import React from "react";
import Badge from "../UI/Badge";
import RatingStars from "../UI/RatingStars";

export default function ProfileHeader({ worker }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center">
      <img
        src={worker.photo}
        alt={worker.name}
        className="w-24 h-24 rounded-xl object-cover border border-gray-200"
      />

      <div className="flex-1 space-y-2">
        <h1 className="text-2xl font-bold text-gray-800">{worker.name}</h1>

        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <Badge text="✅ Verified" />
          <Badge text={worker.category} />
          <span className="flex items-center gap-1">
            <RatingStars rating={worker.rating} />
            <span>({worker.reviewsCount} reviews)</span>
          </span>
        </div>

        <p className="text-gray-500 text-sm">
          <strong>Experience:</strong> {worker.experience}+ years ·{" "}
          <strong>Jobs:</strong> {worker.jobsCompleted} completed
        </p>
      </div>
    </div>
  );
}
