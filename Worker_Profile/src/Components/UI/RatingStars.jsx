import React from "react";

export default function RatingStars({ rating = 4.5 }) {
  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.round(rating) ? "★" : "☆"
  );

  return (
    <span className="text-yellow-500 font-bold text-base" title={`${rating}/5`}>
      {stars.join(" ")}
    </span>
  );
}
