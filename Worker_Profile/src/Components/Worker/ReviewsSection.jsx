import React from "react";
import RatingStars from "../UI/RatingStars.jsx";

export default function ReviewsSection({ reviews = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Customer Reviews
      </h2>

      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.slice(0, 5).map((review) => (
            <div
              key={review.id}
              className="border border-gray-200 rounded-xl p-3 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://i.pravatar.cc/40?u=${review.id}`}
                    alt={review.user}
                    className="w-10 h-10 rounded-full border"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">
                      {review.user}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <RatingStars rating={review.rating} />
              </div>
              <p className="text-gray-600 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No reviews available.</p>
      )}
    </div>
  );
}
