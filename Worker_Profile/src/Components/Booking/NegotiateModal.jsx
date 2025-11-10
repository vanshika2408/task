import React, { useState } from "react";
import Modal from "../UI/Modal.jsx";
import Button from "../UI/Button.jsx";
import Countdown from "../UI/Countdown.jsx";

export default function NegotiateModal({ open, onClose, onOffer }) {
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("Hi! Can we do it for ₹300?");

  const handleSend = () => {
    const value = Number(price);
    if (!value || value <= 0) {
      alert("Enter a valid proposed price.");
      return;
    }
    onOffer({ price: value, message });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <div className="flex items-center justify-between w-full">
          <span>Negotiate Price</span>
          <Countdown seconds={15 * 60} />
        </div>
      }
      footer={
        <div className="flex justify-end gap-2">
          <Button text="Cancel" type="secondary" onClick={onClose} />
          <Button text="Send Offer" onClick={handleSend} />
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Proposed Price (₹)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g., 300"
            className="w-full border border-gray-300 rounded-lg p-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-lg p-2 text-sm"
          />
        </div>

        <p className="text-xs text-gray-500">
          The offer expires automatically in 15 minutes if not accepted.
        </p>
      </div>
    </Modal>
  );
}
