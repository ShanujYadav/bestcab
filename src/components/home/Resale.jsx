import React, { Suspense, lazy, useState } from "react";
import resel from "../../assets/Banner.webp";

const BookingForm = lazy(() => import('../common/BookingModal'));

export const Resale = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative w-full h-[400px] sm:h-[500px] flex items-center justify-center sm:justify-end px-6 sm:px-10 bg-gray-200"
    >
      <img
        src={resel}             
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        decoding="async"
      />
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative text-white max-w-lg text-center sm:text-left">
        <h3 className="text-2xl sm:text-4xl font-bold mb-4">
          Book Your Ride Instantly
        </h3>
        <p className="text-base sm:text-lg mb-6">
          Get the best cab booking experience with our fast and reliable service.
          Travel comfortably with professional drivers and affordable rates.
        </p>
        <button
          className="bg-pink-600 hover:bg-pink-500 text-white font-semibold px-6 py-3 rounded-lg transition"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(true);
          }}
        >
          Book Now
        </button>
      </div>

      <Suspense fallback={null}>
        <BookingForm isOpen={isOpen} setIsOpen={setIsOpen} />
      </Suspense>
    </div>
  );
}
