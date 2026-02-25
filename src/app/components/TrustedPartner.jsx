"use client";
import React, { useState, useEffect } from "react";
import { getSuccessPartners } from "@/lib/api";

// const partners = [
//   { id: 1, img: "/ABS.png" },
//   { id: 2, img: "/hha.png" },
//   { id: 3, img: "/sasco.jfif" },
//   { id: 4, img: "/sata.jfif" },
//   { id: 5, img: "/wallan1.png" },
//   { id: 6, img: "/wallan2.png" },
// ];

const TrustedPartner = () => {
  const [apiPartners, setApiPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const response = await getSuccessPartners();
        if (response?.success && response?.data) {
          setApiPartners(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch success partners", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  return (
    <section className="py-24 bg-gray-100 overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <span className="text-xs tracking-[4px] text-gray-500 block mb-3">
          ~ SUCCESS PARTNERS ~
        </span>

        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          Our Trusted Partners
        </h2>

        <p className="text-gray-500 text-base">
          Reliable automotive partners ensuring quality service from pickup to
          drop-off.
        </p>
      </div>

      {/* Slider */}
      <div className="relative w-full overflow-hidden">
        {!loading && apiPartners.length > 0 && (
          <div className="flex w-max animate-slider">
            {[...apiPartners, ...apiPartners].map((partner, index) => (
              <div
                key={index}
                className="w-[200px] h-[150px] bg-white mx-5 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
              >
                <img
                  src={partner.image_url}
                  alt="partner"
                  className="max-w-[70%] max-h-[80px] object-contain"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Animation CSS Inside Component */}
      <style>
        {`
          @keyframes slider {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-slider {
            animation: slider 25s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default TrustedPartner;