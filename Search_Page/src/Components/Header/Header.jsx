// src/components/Header/Header.jsx
import React, { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";

export default function Header({ onSearch, onCategoryChange, onLocationChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchTerm);
  };

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setCategory(newCategory);
    onCategoryChange?.(newCategory);
  };

  const handleLocationChange = (e) => {
    const newLocation = e.target.value;
    setLocation(newLocation);
    onLocationChange?.(newLocation);
  };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        {/* Logo / App Name */}
        <div className="text-xl font-semibold text-blue-600">Workify</div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex-1 flex items-center bg-gray-100 rounded-full px-3 py-2"
        >
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search by worker name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent flex-1 outline-none px-2 text-sm"
          />
        </form>

        {/* Category Dropdown */}
        <div className="relative">
          <select
            value={category}
            onChange={handleCategoryChange}
            className="appearance-none bg-gray-100 text-sm rounded-full pl-4 pr-8 py-2 outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Electrician">Electrician</option>
            <option value="Plumber">Plumber</option>
            <option value="Carpenter">Carpenter</option>
          </select>
          <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>

        {/* Location Input */}
        <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 w-full sm:w-48">
          <MapPin className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Enter area / pincode"
            value={location}
            onChange={handleLocationChange}
            className="bg-transparent flex-1 outline-none px-2 text-sm"
          />
        </div>
      </div>
    </header>
  );
}
