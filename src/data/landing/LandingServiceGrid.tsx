import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import serviceService from "../../api/client.ts";
import LandingServiceCard from "./LandingServiceCard";

interface Service {
  id: string | number;
  url_name?: string | null;
  urlName?: string | null;
  name: string;
  description?: string;
  thumbnail_url: string;
  base_price?: number | string | null;
  actual_price?: number | string | null;
  [key: string]: unknown;
}

interface SelectedServiceData {
  id: string | number;
  url_name: string | null;
  name: string;
  description?: string;
  thumbnail_url: string;
  base_price?: number | string | null;
  selectedAt: string;
}

const LandingServiceGrid = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchedRef = useRef<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const data = await serviceService.listServices();

      let processedServices: Service[] = [];
      if (Array.isArray(data)) processedServices = data;
      else if (data && Array.isArray(data.services))
        processedServices = data.services;
      else console.warn("Unexpected API response format:", data);

      setServices(processedServices);
    } catch (err) {
      console.error("Error fetching services:", err);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Save selected service to localStorage and navigate
  const handleServiceClick = (service: Service) => {
    if (!service || (!service.id && !service.url_name)) {
      console.warn("Invalid service object:", service);
      return;
    }

    const serviceData: SelectedServiceData = {
      id: service.id,
      url_name: service.url_name || service.urlName || null,
      name: service.name,
      description: service.description,
      thumbnail_url: service.thumbnail_url,
      base_price: service.base_price,
      selectedAt: new Date().toISOString(),
    };

    localStorage.setItem("selectedService", JSON.stringify(serviceData));
    console.log("✅ Service saved:", serviceData);

    // Navigate using url_name when available (preferred), otherwise use id
    const slug = service.url_name || service.urlName || service.id;
    navigate(`/serviceDetails/${slug}`);
  };

  return (
    <section id="services" data-testid="section-services" className="py-8 px-4 md:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl text-[#5A2BE6] font-extrabold mb-2 animate-fade-in-up">
            Our Premium Services
          </h2>
          <p className="text-gray-500 text-lg">
            Professional car care services tailored to your vehicle's needs
          </p>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No services available.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {services.slice(0, 10).map((service) => (
              <LandingServiceCard
                key={service.id}
                name={service.name}
                thumbnail_url={service.thumbnail_url}
                base_price={service.base_price}
                actual_price={service.actual_price}
                onClick={() => handleServiceClick(service)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LandingServiceGrid;