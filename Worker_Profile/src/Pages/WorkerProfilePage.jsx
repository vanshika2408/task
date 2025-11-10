import React from "react";
import ProfileHeader from "../Components/Worker/ProfileHeader.jsx";
import SkillsList from "../Components/Worker/SkillsList.jsx";
import DocumentsGallery from "../Components/Worker/DocumentsGallery.jsx";
import ReviewsSection from "../Components/Worker/ReviewsSection.jsx";
import BookingPanel from "../Components/Booking/BookingPanel.jsx";

export default function WorkerProfilePage() {
  const worker = {
    name: "Amit Verma",
    category: "AC Technician",
    rating: 4.7,
    reviewsCount: 128,
    experience: 5,
    jobsCompleted: 150,
    phone: "+91-9876543210",
    photo:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a2696?q=80&w=600&auto=format&fit=crop",
    skills: [
      "AC Installation",
      "Repair",
      "Maintenance",
      "Gas Refill",
      "Cooling Issues",
    ],
    documents: {
      itiCertificate: "ITI/2020/AC-TECH/4523",
      portfolioPhotos: [
        "https://images.unsplash.com/photo-1581093588401-16ec7cdae114?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1588702547903-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1581093588393-42359a1b8bf1?q=80&w=800&auto=format&fit=crop",
      ],
    },
    reviews: [
      {
        id: 1,
        user: "Rohit S.",
        rating: 5,
        date: "2025-10-12",
        comment: "Quick and professional. AC cooling is perfect now!",
      },
      {
        id: 2,
        user: "Neha M.",
        rating: 4,
        date: "2025-08-03",
        comment: "On time, explained everything clearly. Fair price.",
      },
      {
        id: 3,
        user: "Arjun K.",
        rating: 5,
        date: "2025-07-19",
        comment: "Installation was neat and tidy. Highly recommend.",
      },
      {
        id: 4,
        user: "Pooja D.",
        rating: 5,
        date: "2025-05-21",
        comment: "Great service, polite and efficient.",
      },
      {
        id: 5,
        user: "Karan V.",
        rating: 4,
        date: "2025-03-02",
        comment: "Good work, a bit of wait during peak hours.",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile content */}
        <div className="lg:col-span-2 space-y-6">
          <ProfileHeader worker={worker} />
          <SkillsList skills={worker.skills} />
          <DocumentsGallery documents={worker.documents} />
          <ReviewsSection reviews={worker.reviews} />
        </div>

        {/* Right: Booking panel */}
        <div className="lg:col-span-1">
          <BookingPanel worker={worker} />
        </div>
      </div>
    </div>
  );
}
