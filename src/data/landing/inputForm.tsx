import React, { useState, useEffect, useRef, useMemo } from "react";
import { useLocation, useNavigate, Location } from "react-router-dom";
import { useCity } from "../../context/CityContext";
import carService from "../../services/carService.ts";
import serviceService from "../../api/client.ts";

interface Service {
  id: string | number;
  name?: string;
  title?: string;
  [key: string]: unknown;
}

interface CarVariant {
  id: string | number;
  name: string;
  fuel_type: string;
  transmission: string;
}

interface CarModel {
  id: string | number;
  name: string;
  segment?: string;
  fuel_type?: string;
  fuelType?: string;
  transmission?: string;
  variants?: CarVariant[];
}

interface CarBrand {
  id: string | number;
  name: string;
  logo_url: string;
  models: CarModel[];
}

interface UtmParams {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
}

interface BookingLocationState {
  packageId?: string | number;
}

interface Vehicle {
  id: string | number;
  name: string;
  details: string;
  registration_number: string | null;
  brand?: string;
  model?: string;
  variant?: string;
}

interface BookingPayload {
  name: string;
  phone: string;
  modelId: number;
  registrationNo: string | null;
  fuelType: string;
  transmission: string;
  serviceId: number;
  packageId: number | null;
  pincode: string | null;
  source: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
}

interface InputFormProps {
  onClose?: () => void;
  serviceId?: string | number | null;
}

const InputForm: React.FC<InputFormProps> = ({ onClose, serviceId }) => {
  const location = useLocation() as Location & { state: BookingLocationState | null };
  const navigate = useNavigate();

  // Extract all UTM parameters from URL
  const utmParams: UtmParams = useMemo(() => {
    try {
      const params = new URLSearchParams(location.search);
      return {
        utm_source: params.get("utm_source") || null,
        utm_medium: params.get("utm_medium") || null,
        utm_campaign: params.get("utm_campaign") || null,
      };
    } catch (err) {
      return { utm_source: null, utm_medium: null, utm_campaign: null };
    }
  }, [location.search]);

  const { selectedCity } = useCity();
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    serviceId ? String(serviceId) : ""
  );

  useEffect(() => {
    if (serviceId != null) {
      setSelectedServiceId(String(serviceId));
    }
  }, [serviceId]);

  const selectedPackageId = location?.state?.packageId || null;

  const [brands, setBrands] = useState<CarBrand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<CarBrand | null>(null);
  const [selectedModel, setSelectedModel] = useState<CarModel | null>(null);
  const [registrationNumber, setRegistrationNumber] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [pincode, setPincode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [brandDropdownOpen, setBrandDropdownOpen] = useState<boolean>(false);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState<boolean>(false);
  const [modelDropdownOpen, setModelDropdownOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const brandButtonRef = useRef<HTMLButtonElement>(null);
  const brandDropdownRef = useRef<HTMLDivElement>(null);
  const serviceButtonRef = useRef<HTMLButtonElement>(null);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const modelButtonRef = useRef<HTMLButtonElement>(null);
  const modelDropdownRef = useRef<HTMLDivElement>(null);
  const [brandDropdownStyle, setBrandDropdownStyle] = useState<React.CSSProperties>({});
  const [serviceDropdownStyle, setServiceDropdownStyle] = useState<React.CSSProperties>({});
  const [modelDropdownStyle, setModelDropdownStyle] = useState<React.CSSProperties>({});

  // ──────────────── Fetch Brands ────────────────
  useEffect(() => {
    const fetchMakes = async () => {
      setLoading(true);
      try {
        const resp = await carService.getCarMakes();
        const makes = Array.isArray(resp) ? resp : resp?.data || [];

        const processed: CarBrand[] = makes.map((m: any) => ({
          id: m.id || m.make_id || m.brand_id,
          name: m.name || m.make_name || m.brand_name,
          logo_url:
            m.logo_url ||
            `https://d1ervo4u9vg497.cloudfront.net/logos/${(m.name || "")
              .toLowerCase()
              .replace(/\s+/g, "")}.png`,
          models: [],
        }));

        setBrands(processed);
      } catch (err) {
        console.error("Error fetching car makes:", err);
        setError("Failed to load car makes");
      } finally {
        setLoading(false);
      }
    };
    fetchMakes();
  }, []);

  // Fetch services for dropdown
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const resp = await serviceService.fetchServices();
        const list = Array.isArray(resp) ? resp : resp?.data || [];
        setServices(list);
      } catch (err) {
        console.error("Failed to load services", err);
        setError("Failed to load services");
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // ──────────────── Handlers ────────────────
  const handleBrandSelect = (brand: CarBrand) => {
    setSelectedBrand(brand);
    setSelectedModel(null);
    setBrandDropdownOpen(false);

    (async () => {
      try {
        setLoading(true);
        const makeId = brand.id;
        const modelsResp = await carService.getCarModels(makeId);

        const modelsArr = Array.isArray(modelsResp)
          ? modelsResp
          : modelsResp?.data || [];

        const processedModels: CarModel[] = modelsArr.map((model: any) => ({
          id: model.id || model.model_id,
          name: model.name || model.model_name,
          segment: model.segment || "",
          fuel_type: model.fuel_type || model.fuelType || "",
        }));

        setSelectedBrand((prev) =>
          prev ? { ...prev, models: processedModels } : prev
        );
      } catch (err) {
        console.error("Failed to fetch models:", err);
        setError("Failed to load models");
      } finally {
        setLoading(false);
      }
    })();
  };

  useEffect(() => {
    function updateDropdownPosition() {
      // place the dropdown directly below the button inside the local wrapper
      setBrandDropdownStyle({
        position: "absolute",
        top: "calc(100% + 8px)",
        left: 0,
        width: "100%",
        zIndex: 10000,
        maxHeight: "240px",
        overflowY: "auto",
      });
    }

    if (brandDropdownOpen) {
      updateDropdownPosition();
      window.addEventListener("resize", updateDropdownPosition);
    }

    return () => {
      window.removeEventListener("resize", updateDropdownPosition);
    };
  }, [brandDropdownOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (brandDropdownOpen) {
        const btn = brandButtonRef.current;
        const dd = brandDropdownRef.current;
        if (btn && !btn.contains(target) && (!dd || !dd.contains(target))) {
          setBrandDropdownOpen(false);
        }
      }
      if (serviceDropdownOpen) {
        const btn = serviceButtonRef.current;
        const dd = serviceDropdownRef.current;
        if (btn && !btn.contains(target) && (!dd || !dd.contains(target))) {
          setServiceDropdownOpen(false);
        }
      }
      if (modelDropdownOpen) {
        const btn = modelButtonRef.current;
        const dd = modelDropdownRef.current;
        if (btn && !btn.contains(target) && (!dd || !dd.contains(target))) {
          setModelDropdownOpen(false);
        }
      }
    }

    if (brandDropdownOpen || serviceDropdownOpen || modelDropdownOpen)
      document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [brandDropdownOpen, serviceDropdownOpen, modelDropdownOpen]);

  const handleServiceSelect = (service: Service) => {
    setSelectedServiceId(String(service.id));
    setServiceDropdownOpen(false);
    // Intentionally not persisting selectedService to localStorage per requirements
  };

  const handleModelSelect = (model: CarModel) => {
    setSelectedModel(model);
    setModelDropdownOpen(false);
  };

  // Validation functions
  const validatePhoneNumber = (phone: string): boolean => {
    const cleanPhone = phone.replace(/\D/g, "");
    return cleanPhone.length === 10;
  };

  const validateCustomerName = (name: string): boolean => {
    return /^[a-zA-Z\s]{3,}$/.test(name.trim());
  };

  const normalizeRegistrationNumber = (regNum: string): string => {
    return regNum?.trim().toUpperCase() || "";
  };

  // ──────────────── UI ────────────────

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!customerName?.trim()) return setError("Please enter your name");
    if (!validateCustomerName(customerName))
      return setError(
        "Name must contain only letters and be at least 3 characters",
      );
    if (!phoneNumber?.trim()) return setError("Please enter your phone number");
    if (!validatePhoneNumber(phoneNumber))
      return setError("Please enter a valid 10-digit phone number");
    if (!selectedBrand || !selectedModel)
      return setError("Please select both brand and model");
    if (!selectedServiceId) return setError("Service not selected");

    try {
      const variant: CarVariant = selectedModel.variants?.[0] || {
        id: selectedModel.id,
        name: "Standard",
        fuel_type: selectedModel.fuel_type || "Petrol",
        transmission: selectedModel.transmission || "Manual",
      };

      const payload: BookingPayload = {
        name: customerName.trim(),
        phone: phoneNumber.trim(),
        modelId: Number(selectedModel.id),
        registrationNo: normalizeRegistrationNumber(registrationNumber) || null,
        fuelType: variant.fuel_type,
        transmission: variant.transmission,
        serviceId: Number(selectedServiceId),
        packageId: selectedPackageId ? Number(selectedPackageId) : null,
        pincode: pincode.trim() || null,
        source: "website",
        utm_source: utmParams.utm_source,
        utm_medium: utmParams.utm_medium,
        utm_campaign: utmParams.utm_campaign,
        city: selectedCity || null,
      };

      console.log("Submitting payload:", payload);
      setLoading(true);

      // call API
      const response = await carService.createBooking(payload);
      console.info("createBooking response:", response);

      const bookingData = response?.data || response;
      console.info("bookingData:", bookingData);

      // Basic success detection: API might return an object with success flag
      const failed =
        bookingData?.error ||
        bookingData?.status === "failed" ||
        bookingData?.success === false;
      if (failed) {
        const msg =
          bookingData?.message || bookingData?.error || "Failed to add car";
        setError(msg);
        setLoading(false);
        return;
      }

      // Do not persist response to localStorage

      console.info("Car details added successfully!");

      const vehicleData: Vehicle = {
        name: `${selectedModel.name} ${variant.name}`,
        details: `${variant.fuel_type}, ${variant.transmission}`,
        registration_number:
          normalizeRegistrationNumber(registrationNumber) || null,
        brand: selectedBrand.name,
        model: selectedModel.name,
        variant: variant.name,
        id: variant.id,
      };

      const apiVehicle =
        bookingData?.user_car ||
        bookingData?.car ||
        bookingData?.vehicle ||
        null;

      let currentVehicleStored: Vehicle = vehicleData;

      if (apiVehicle) {
        try {
          const normalized: Vehicle = {
            id:
              apiVehicle.id ||
              apiVehicle.user_car_id ||
              apiVehicle.car_id ||
              apiVehicle._id ||
              vehicleData.id,
            name:
              apiVehicle.name ||
              [apiVehicle.brand, apiVehicle.model].filter(Boolean).join(" ") ||
              vehicleData.name,
            details:
              apiVehicle.details ||
              [apiVehicle.fuel_type, apiVehicle.transmission]
                .filter(Boolean)
                .join(", ") ||
              vehicleData.details,
            registration_number:
              apiVehicle.registration_no ||
              apiVehicle.registrationNumber ||
              vehicleData.registration_number,
            brand: apiVehicle.brand || vehicleData.brand,
            model: apiVehicle.model || vehicleData.model,
            variant: apiVehicle.variant || vehicleData.variant,
          };

          currentVehicleStored = normalized;
        } catch (normErr) {
          console.warn(
            "Normalization failed",
            normErr,
            "apiVehicle:",
            apiVehicle,
          );
        }
      }
      navigate("/lp/booking-success", {
        state: { vehicle: currentVehicleStored, bookingData },
      });
    } catch (err: any) {
      console.error("submit error:", err, err?.response?.data || err.message);
      setError("Failed to add car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full relative">
      <>
        {loading && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin h-10 w-10 border-4 border-[#5A2BE6] border-t-transparent rounded-full"></div>
              <p className="text-sm text-gray-600 font-medium">Processing...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
            <svg
              className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm text-red-700 flex-1">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
            <svg
              className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm text-green-700 flex-1">{success}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="landing-form-class"
          id="landing-form"
        >
          {/* Personal Details Section */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                  setCustomerName(value);
                }}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                maxLength={10}
                inputMode="numeric"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                placeholder="Enter 10-digit mobile number"
                value={phoneNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setPhoneNumber(value);
                }}
                required
              />
            </div>
          </div>

          {/* Service Selection */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Select Service <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={() => setServiceDropdownOpen(!serviceDropdownOpen)}
              ref={serviceButtonRef}
              className="w-full flex items-center justify-between px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:border-[#5A2BE6] focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-left"
            >
              <span
                className={`flex-1 text-sm ${selectedServiceId ? "text-gray-900" : "text-gray-400"}`}
              >
                {selectedServiceId ? (
                  (() => {
                    const selected = services.find((s) => String(s.id) === selectedServiceId)
                    return selected?.name || selected?.title || "Choose a service"
                  })()
                ) : (
                  "Choose a service"
                )}
              </span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform ${serviceDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {serviceDropdownOpen && (
              <div
                ref={serviceDropdownRef}
                style={serviceDropdownStyle}
                className="bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden"
              >
                <div className="max-h-60 overflow-y-auto">
                  {services.length === 0 ? (
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                      {loading
                        ? "Loading services..."
                        : "No services available"}
                    </div>
                  ) : (
                    services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleServiceSelect(service)}
                        className="w-full px-4 py-3 text-left hover:bg-[#5A2BE6]/5 transition-colors flex items-center gap-3 border-b border-gray-100 last:border-b-0"
                      >
                        <span className="text-sm text-gray-900 font-medium">
                          {service.name || service.title}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Car Brand Dropdown */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Select Car Brand <span className="text-red-500">*</span>
            </label>
            <button
              id="brand-select-button"
              type="button"
              onClick={() => setBrandDropdownOpen(!brandDropdownOpen)}
              ref={brandButtonRef}
              className="w-full flex items-center justify-between px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:border-[#5A2BE6] focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-left"
            >
              <span
                className={`flex-1 text-sm ${selectedBrand ? "text-gray-900" : "text-gray-400"}`}
              >
                {selectedBrand ? selectedBrand.name : "Choose your car brand"}
              </span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform ${brandDropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {brandDropdownOpen && (
              <div
                ref={brandDropdownRef}
                style={brandDropdownStyle}
                className="bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden"
              >
                <div className="max-h-60 overflow-y-auto">
                  {brands.length === 0 ? (
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                      No brands available
                    </div>
                  ) : (
                    brands.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => handleBrandSelect(brand)}
                        className="w-full px-4 py-3 text-left hover:bg-[#5A2BE6]/5 transition-colors flex items-center gap-3 border-b border-gray-100 last:border-b-0"
                      >
                        <span className="text-sm text-gray-900 font-medium">
                          {brand.name}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Car Model */}
          {selectedBrand && (
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Car Model <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
                ref={modelButtonRef}
                className="w-full flex items-center justify-between px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:border-[#5A2BE6] focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-left"
              >
                <span
                  className={`flex-1 text-sm ${selectedModel ? "text-gray-900" : "text-gray-400"}`}
                >
                  {selectedModel ? selectedModel.name : "Choose model"}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${modelDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {modelDropdownOpen && (
                <div
                  ref={modelDropdownRef}
                  style={modelDropdownStyle}
                  className="bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden "
                >
                  <div className="max-h-60 overflow-y-auto">
                    {selectedBrand.models.length === 0 ? (
                      <div className="px-4 py-3 text-sm text-gray-500 text-center">
                        No models available
                      </div>
                    ) : (
                      selectedBrand.models.map((model) => (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => handleModelSelect(model)}
                          className="w-full px-4 py-3 text-left hover:bg-[#5A2BE6]/5 transition-colors flex items-center gap-3 border-b border-gray-100 last:border-b-0"
                        >
                          <span className="text-sm text-gray-900 font-medium">
                            {model.name}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Registration Number */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Vehicle Registration Number{" "}
              <span className="text-gray-400 text-xs">(Optional)</span>
            </label>
            <input
              type="text"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A2BE6] focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400 uppercase"
              placeholder="e.g., MH12AB1234"
              value={registrationNumber}
              onChange={(e) => {
                const value = e.target.value
                  .toUpperCase()
                  .replace(/[^A-Z0-9\s]/g, "");
                setRegistrationNumber(value);
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#5A2BE6] to-[#7C3FFF] text-white py-3 rounded-lg font-bold text-base hover:from-[#4A1BD6] hover:to-[#6C2FEF] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Booking...</span>
              </span>
            ) : (
              "Book Now"
            )}
          </button>
        </form>
      </>
    </div>
  );
};

export default InputForm;