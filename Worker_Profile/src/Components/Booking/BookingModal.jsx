import React, { useState } from "react";
import Modal from "../UI/Modal.jsx";
import AvailabilityCalendar from "./AvailabilityCalendar.jsx";
import TimeSlots from "./TimeSlots.jsx";
import ServiceDetailsForm from "./ServiceDetailsForm.jsx";

export default function BookingModal({ open, onClose, onConfirm }) {
  const [date, setDate] = useState(new Date());
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  // Dummy availability for next 7 days
  const availabilityByDate = (() => {
    const map = {};
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const key = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + i
      )
        .toISOString()
        .slice(0, 10);
      map[key] =
        i % 3 === 0 ? "unavailable" : i % 3 === 1 ? "partial" : "available";
    }
    return map;
  })();

  const slots = [
    { id: 1, label: "9:00 AM - 11:00 AM", status: "available" },
    { id: 2, label: "11:30 AM - 1:00 PM", status: "booked" },
    { id: 3, label: "2:00 PM - 4:00 PM", status: "available" },
    { id: 4, label: "4:30 PM - 6:00 PM", status: "break" },
  ];

  const handleFormSubmit = (data) => {
    if (!selectedSlotId) {
      alert("Please select a time slot first!");
      return;
    }
    const chosenSlot = slots.find((s) => s.id === selectedSlotId);
    onConfirm({
      date: date.toDateString(),
      slot: chosenSlot.label,
      ...data,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Book a Slot">
      <div className="space-y-4">
        <AvailabilityCalendar
          availabilityByDate={availabilityByDate}
          value={date}
          onChange={setDate}
        />
        <TimeSlots
          slots={slots}
          selected={selectedSlotId}
          onSelect={setSelectedSlotId}
        />
        <ServiceDetailsForm onSubmit={handleFormSubmit} />
      </div>
    </Modal>
  );
}
