import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import WorkerProfilePage from "./Pages/WorkerProfilePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/worker/1" replace />} />
      <Route path="/worker/:id" element={<WorkerProfilePage />} />
    </Routes>
  );
}
