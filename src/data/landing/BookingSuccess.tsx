import React from "react";
import { useLocation, useNavigate, Location } from "react-router-dom";

interface Vehicle {
  name: string;
  details: string;
  registration_number?: string;
}

interface BookingSuccessLocationState {
  vehicle?: Vehicle;
}

const BookingSuccess: React.FC = () => {
  const { state } = useLocation() as Location & { state: BookingSuccessLocationState | null };
  const navigate = useNavigate();

  const vehicle = state?.vehicle;

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white p-8 text-center animate-fadeIn max-w-xl w-full">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Sit Back and Relax!</h1>
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold text-[#5a2be6] mb-3">Booking Successful!</h3>

        <p className="text-gray-600 mb-4 leading-relaxed text-base">
          Thank you for choosing our service. Our team will contact you within a few hours to confirm your booking details.
        </p>

        {vehicle && (
          <div className="mb-6 text-left bg-gray-50 p-4 rounded-lg border border-gray-100">
            <p className="text-sm text-gray-700">
              <strong>Vehicle:</strong> {vehicle.name}
            </p>
            <p className="text-sm text-gray-600">{vehicle.details}</p>
            {vehicle.registration_number && (
              <p className="text-sm text-gray-600">Reg. No.: {vehicle.registration_number}</p>
            )}
          </div>
        )}

        <div className="flex gap-2 mt-4 justify-center">
          <button
            onClick={() => navigate("/")}
            className="w-2/3 bg-gradient-to-r from-[#5A2BE6] to-[#7C3FFF] text-white py-3 px-6 rounded-lg font-bold text-base hover:from-[#4A1BD6] hover:to-[#6C2FEF] transition-all shadow-md cursor-pointer"
          >
            Make Another Booking
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-1/3 border border-gray-200 py-3 px-6 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-all cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;