import React from "react";
import { X } from "lucide-react";
import { ConnectForm } from "./ConnectForm";

const BookingForm = ({ isOpen, setIsOpen }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 p-4">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-lg relative text-white">

        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 transition duration-300"
          onClick={() => setIsOpen(false)}
        >
          <X size={26} />
        </button>

        {/* Form Section */}
        <div className="mt-6">
          <ConnectForm />
        </div>
      </div>
    </div>


  );
};

export default BookingForm;
