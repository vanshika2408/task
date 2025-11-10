import React, { useState } from "react";
import Button from "../UI/Button.jsx";
import BookingModal from "./BookingModal.jsx";
import NegotiateModal from "./NegotiateModal.jsx";
import PricingOptions from "./PricingOptions.jsx";

export default function BookingPanel({ worker }) {
  const basePrice = 350;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isNegotiateOpen, setIsNegotiateOpen] = useState(false);

  const handleConfirm = (data) => {
    alert(`Booking confirmed for ${data.date} (${data.slot})`);
  };

  const handleOffer = ({ price, message }) => {
    alert(`Offer sent: ₹${price}\nMessage: ${message}`);
  };

  return (
    <div className="space-y-5">
      <PricingOptions
        basePrice={basePrice}
        onBook={() => setIsBookingOpen(true)}
        onNegotiate={() => setIsNegotiateOpen(true)}
      />

      <div className="bg-white rounded-2xl shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Actions</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button text="Confirm Booking" onClick={() => setIsBookingOpen(true)} />
          <Button
            text="Contact Worker"
            type="secondary"
            onClick={() => alert("Chat feature coming soon")}
          />
          <Button
            text={`Call ${worker.phone}`}
            type="outline"
            onClick={() => (window.location.href = `tel:${worker.phone}`)}
          />
        </div>
      </div>

      <BookingModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onConfirm={handleConfirm}
      />

      <NegotiateModal
        open={isNegotiateOpen}
        onClose={() => setIsNegotiateOpen(false)}
        onOffer={handleOffer}
      />
    </div>
  );
}
