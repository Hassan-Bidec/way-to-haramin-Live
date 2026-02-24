"use client";

import Image from "next/image";

export default function TrustWay() {
  const logos = [
    { id: 1, img: "/ABS.png", alt: "Saudi Airlines Logo" },
    { id: 2, img: "/hha.png", alt: "SASCO Logo" },
    { id: 3, img: "/sasco.jfif", alt: "CABS Logo" },
    { id: 4, img: "/sata.jfif", alt: "SATA Logo" },
    { id: 5, img: "/tt1.jfif", alt: "HHA Logo" },
    { id: 6, img: "/tt2.jfif", alt: "Aljomaih Logo" },
    { id: 7, img: "/wallan1.png", alt: "Almajdouie Logo" },
    { id: 8, img: "/hha.png", alt: "Wallan Logo" },
  ];

  return (
    <section
      className="relative py-16 bg-gray-50 bg-cover bg-center"
      style={{ backgroundImage: "url('/s-1.png')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/40 to-white"></div>
      <div className="absolute inset-0 bg-white/90"></div>
      {/* Optional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/40 to-white"></div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <p className="text-sm tracking-widest uppercase text-gray-600 mb-2">
          Our Services Provider
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2">
          Your Journey, Our Responsibility
        </h2>
        <p className="text-gray-600 text-sm md:text-base mb-12">
          Stress-free Car Rentals for Makkah & Madinah
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-y-6 gap-x-2 mx-auto justify-center">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="bg-white w-[190px] h-[160px] rounded-lg p-4 flex items-center justify-center shadow-sm"
            >
              <Image
                src={logo.img}
                alt={logo.alt}
                width={150}
                height={100}
                className="object-contain w-full h-full"
              />
            </div>
          ))}
        </div>

        <button className="mt-8 px-6 py-2 bg-green-900 text-white rounded hover:bg-green-800 transition">
          View All
        </button>
      </div>
    </section>
  );
}