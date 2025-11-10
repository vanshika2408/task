import React from "react";
import Button from "../UI/Button.jsx";

export default function PricingOptions({ basePrice, onBook, onNegotiate }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Pricing</h3>

      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <p className="text-sm text-gray-500">Base Price</p>
          <p className="text-3xl font-bold text-green-600">₹{basePrice}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <Button text="Book at Base Price" onClick={onBook} />
          <Button
            text="Negotiate Price (15 min)"
            type="secondary"
            onClick={onNegotiate}
          />
        </div>
      </div>
    </div>
  );
}
