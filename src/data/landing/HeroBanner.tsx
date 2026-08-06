import React, { useState, useEffect } from "react";
import bannerImg from "../../assets/lp/Homebanner.png";
import appStoreBadge from "../../assets/lp/App-store.png";
import googlePlayBadge from "../../assets/lp/Play-store.png";
import serviceService from "../../api/client.ts";
import carService from "../../services/carService.ts";
import InputForm from "../landing/inputform.tsx";

interface Service {
  id: string | number;
  name: string;
  [key: string]: unknown;
}

interface CarMake {
  id: string | number;
  name: string;
  [key: string]: unknown;
}

interface CarModel {
  id: string | number;
  name: string;
  [key: string]: unknown;
}

const HeroBanner: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [carMakes, setCarMakes] = useState<CarMake[]>([]);
  const [carModels, setCarModels] = useState<CarModel[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string | number | null>(null);
  const [showMobileDialog, setShowMobileDialog] = useState<boolean>(false);
  // Local form state
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  const APP_STORE_LINK = "https://apps.apple.com/in/app/carqure/id6754867237";
  const PLAY_STORE_LINK =
    "https://play.google.com/store/apps/details?id=com.huetouch.carqurecustomer";

  // Fetch services and car makes on component mount
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [servicesData, makesData] = await Promise.all([
          serviceService.listServices(),
          carService.getCarMakes(),
        ]);
        setServices(servicesData);
        setCarMakes(makesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // Fetch car models when a brand is selected
  useEffect(() => {
    const fetchModels = async () => {
      if (selectedBrand) {
        try {
          const modelsData = await carService.getCarModels(selectedBrand);
          setCarModels(modelsData);
        } catch (error) {
          console.error("Error fetching models:", error);
          setCarModels([]);
        }
      } else {
        setCarModels([]);
      }
    };
    fetchModels();
  }, [selectedBrand]);

  return (
    <section
      className="w-full relative py-8 sm:py-12 md:py-24 bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${bannerImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-800/30 to-transparent"></div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 animate-fadeInUp px-4 sm:px-6">
        <div className="space-y-3 sm:space-y-4 w-full md:w-1/2">
          <h1 className="text-4xl md:text-6xl text-white font-bold leading-tight drop-shadow-lg animate-fadeInUp text-center md:text-left">
            Premium Car Care
            <br />
            at Your Doorstep
          </h1>
          <p className="text-base md:text-xl text-gray-200 max-w-xl font-medium animate-fadeInUp text-center md:text-left">
            Professional repairs, maintenance, and detailing services delivered
            with excellence. Quality you can trust, convenience you deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 animate-fadeIn items-center justify-center md:justify-start">
            <p className="text-white font-bold mb-2 sm:mb-0">Get the App Now</p>
            <div className="flex gap-4">
              <div>
                <a
                  href={APP_STORE_LINK}
                  className="block"
                  aria-label="Download on the App Store"
                >
                  <img
                    src={appStoreBadge}
                    alt="Available on the App Store"
                    className="h-11 w-auto block drop-shadow-lg scale-125 transition-transform duration-200"
                  />
                </a>
              </div>
              <div>
                <a
                  href={PLAY_STORE_LINK}
                  className="block"
                  aria-label="Get it on Google Play"
                >
                  <img
                    src={googlePlayBadge}
                    alt="Get it on Google Play"
                    className="h-10 w-auto block drop-shadow-lg transition-transform duration-200"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center animate-fadeInUp w-full md:w-1/2">
          <div className="relative w-full max-w-sm sm:max-w-md hidden md:block">
            {/* Soft highlight glow */}
            <div
              className="absolute -inset-2 sm:-inset-3 rounded-3xl z-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 30%, #6C63FF33 0%, #5A2BE622 60%, transparent 100%)",
                filter: "blur(10px)",
                opacity: 0.8,
              }}
            />
            <div className="relative bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-5 w-full z-10 flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-2 ">Request a Call Back</h2>
              <p className="text-gray-600 mb-3">
                Fill in your details and we'll contact you within 24 hours
              </p>
              <InputForm serviceId={selectedServiceId} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Book Now Button */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg p-4">
        <button
          onClick={() => setShowMobileDialog(true)}
          className="w-full bg-[#5A2BE6] text-white py-3 rounded-lg font-bold text-lg hover:bg-[#4A1BD6] transition-colors"
        >
          Book Now
        </button>
      </div>

      {/* Mobile Dialog */}
      {showMobileDialog && (
        <div className="md:hidden fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileDialog(false)}
          />

          {/* Dialog Content */}
          <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp">
            {/* Close Button */}
            <button
              onClick={() => setShowMobileDialog(false)}
              className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
              aria-label="Close dialog"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-2 text-center">
                Get Your Free Quote
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                Fill in your details and we'll contact you within 24 hours
              </p>
              <InputForm
                serviceId={selectedServiceId}
                onClose={() => setShowMobileDialog(false)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroBanner;