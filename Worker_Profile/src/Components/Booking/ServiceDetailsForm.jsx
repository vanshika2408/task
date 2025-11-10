import React from "react";
import { useForm } from "react-hook-form";
import Button from "../UI/Button.jsx";

export default function ServiceDetailsForm({ onSubmit, defaultValues = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues,
  });

  const photo = watch("photo")?.[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Description */}
      <div>
        <label className="block text-sm font-semibold mb-1 text-gray-700">
          Work Description
        </label>
        <textarea
          {...register("description", { required: "Please describe the work" })}
          rows={3}
          placeholder="What work do you need?"
          className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>
        {errors.description && (
          <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
        )}
      </div>

      {/* Photo Upload */}
      <div>
        <label className="block text-sm font-semibold mb-1 text-gray-700">
          Upload Photo (optional)
        </label>
        <input
          type="file"
          accept="image/*"
          {...register("photo")}
          className="w-full text-sm border border-gray-300 rounded-lg p-2"
        />
        {photo && (
          <p className="text-xs text-gray-500 mt-1">Selected: {photo.name}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button text="Confirm Booking" type="primary" />
      </div>
    </form>
  );
}
