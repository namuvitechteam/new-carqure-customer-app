import React from "react";
import img1 from "../../assets/lp/image1.png";

interface Review {
  name: string;
  service: string;
  text: string;
  rating: number;
}

const reviews: Review[] = [
  {
    name: "Arun Kumar",
    service: "Brake Repair - Hyundai Creta",
    text: "Service was quick and professional. Highly recommend CarQure for busy people!",
    rating: 4,
  },
  {
    name: "Priya Ramesh",
    service: "Oil Change & Detailing - Maruti Swift",
    text: "Loved the convenience and the technician was very polite. My Swift looks new!",
    rating: 5,
  },
  {
    name: "Sathish Narayanan",
    service: "Full Service & Inspection - Tata Nexon",
    text: "Detailed inspection and clear report. Will use CarQure again for my Nexon.",
    rating: 4,
  },
  {
    name: "Meena Subramanian",
    service: "Emergency Roadside Service - Honda City",
    text: "Quick response and solved my issue on the spot. Great for emergencies!",
    rating: 5,
  },
  {
    name: "Vignesh Raj",
    service: "Engine Diagnostics - Kia Seltos",
    text: "Technician explained everything and fixed my Seltos efficiently. Excellent!",
    rating: 3,
  },
  {
    name: "Lakshmi Balaji",
    service: "Transmission Service - Toyota Innova",
    text: "Very convenient and expert service for my Innova. Will recommend to friends.",
    rating: 4,
  },
];

const Reviews: React.FC = () => (
  <section
    className="w-full py-16 bg-no-repeat bg-cover bg-center relative text-white"
    style={{ backgroundImage: `url(${img1})` }}
  >
    {/* overlay for better contrast */}
    <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-900/60 to-blue-800/70"></div>
    <div className="relative z-10 max-w-6xl mx-auto p-3 md:p-0">
      <div className="mb-6">
        <h2 className="text-2xl md:text-4xl font-extrabold text-center mb-2 animate-fade-in-up">
          What Our Customers Say
        </h2>
        <p className="text-md md:text-xl text-blue-200 text-center animate-fade-in-up">
          Join thousands of satisfied customers who trust CarQure for their car
          care needs
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
        {reviews.map((r, i) => (
          <div
            className="flex flex-col items-start bg-white/20 rounded-2xl shadow-xl p-4 hover:scale-105 hover:bg-white/20 transition-all duration-300 group"
            key={i}
          >
            <div className="text-lg font-bold mb-1 text-white group-hover:text-blue-200 transition">
              {r.name}
            </div>
            <div className="text-blue-200 text-base mb-2">{r.service}</div>
            <div className="mb-2">
              {Array(5)
                .fill(0)
                .map((_, j) => (
                  <span key={j} className={`text-yellow-400 text-xl mr-1 ${j < r.rating ? '' : 'opacity-30'}`}>
                    ★
                  </span>
                ))}
            </div>
            <div className="italic text-blue-100 text-base">“{r.text}”</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;