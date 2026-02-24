"use client";

import { useState } from "react";
import { t } from "i18next";
import { ArrowLeft, MapPin, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA
// Replace VENDORS with: axios.get("API_LINK/vendors")
// Replace each vendor's routes/cars/prices with: axios.get(`API_LINK/vendors/${id}/routes`)
// ─────────────────────────────────────────────────────────────────────────────

const VENDORS = [
  {
    id: 1,
    name: "Makkah Taxi Services",
    img: "/vendor1.jfif",
    description: "Reliable and comfortable taxi service throughout Makkah.",
    routes: [
      "Airport to Haram",
      "Haram to Hotel",
      "Makkah Ziyarat",
      "Makkah to Madinah",
    ],
    cars: [
      { name: "Camry", sub: "" },
      { name: "GMC", sub: "2023" },
      { name: "Hiace", sub: "" },
    ],
    prices: [
      ["250", "400", "300"],
      ["200", "350", "250"],
      ["300", "500", "400"],
      ["500", "800", "650"],
    ],
  },
  {
    id: 2,
    name: "Madinah Elite Transport",
    img: "/vendor2.jfif",
    description: "Premium transport solutions for pilgrims in Madinah.",
    routes: [
      "Madinah Airport Pickup",
      "Masjid Nabawi Drop",
      "Madinah Ziyarat",
      "Madinah to Makkah",
      "Madinah City Tour",
    ],
    cars: [
      { name: "Camry", sub: "" },
      { name: "Hyundai H1", sub: "" },
      { name: "Coaster", sub: "" },
    ],
    prices: [
      ["180", "300", "500"],
      ["150", "250", "450"],
      ["220", "380", "600"],
      ["500", "750", "1100"],
      ["350", "600", "900"],
    ],
  },
  {
    id: 3,
    name: "Al-Haramain Rides",
    img: "/vendor3.jfif",
    description: "Serving hajj and umrah pilgrims since 2005.",
    routes: [
      "Jeddah Airport to Makkah",
      "Jeddah Airport to Madinah",
      "Makkah Hotel to Haram",
    ],
    cars: [
      { name: "Camry", sub: "" },
      { name: "GMC", sub: "2016–2020" },
      { name: "GMC", sub: "2023" },
      { name: "Bus", sub: "" },
    ],
    prices: [
      ["250", "400", "550", "800"],
      ["600", "900", "1000", "1800"],
      ["120", "200", "300", "500"],
    ],
  },
  {
    id: 4,
    name: "Jeddah Gateway Cabs",
    img: "/vendor4.jfif",
    description: "Fast airport-to-hotel transfers and city tours in Jeddah.",
    routes: [
      "Jeddah City Tour",
      "Airport Transfer",
      "Jeddah to Taif",
      "Hotel Shuttle",
    ],
    cars: [
      { name: "Camry", sub: "" },
      { name: "Hyundai H1", sub: "" },
      { name: "Hiace", sub: "" },
    ],
    prices: [
      ["200", "350", "450"],
      ["150", "250", "350"],
      ["500", "700", "1000"],
      ["100", "180", "260"],
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Vendor Card
// ─────────────────────────────────────────────────────────────────────────────
function VendorCard({ vendor, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={onClick}
      className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer border border-gray-100 group"
    >
      {/* Image */}
      <div className="w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 bg-gray-50 flex items-center justify-center">
        {imgError || !vendor.img ? (
          <Building2 className="w-8 h-8 text-[#015131]/30" />
        ) : (
          <img
            src={vendor.img}
            alt={vendor.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#015131] flex-shrink-0" />
          <h3 className="text-[#015131] text-base md:text-lg font-bold truncate">
            {vendor.name}
          </h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mt-0.5">
          {vendor.description}
        </p>
        <p className="text-xs text-gray-400 mt-1 italic">
          {vendor.routes.length} routes available
        </p>
      </div>

      {/* Arrow */}
      <span className="self-center text-gray-400 text-xl font-bold flex-shrink-0 group-hover:translate-x-1 transition-transform">
        ›
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Price Table — receives vendor-specific routes/cars/prices
// Original UI preserved exactly: desktop grid + mobile accordion + footer
// ─────────────────────────────────────────────────────────────────────────────
function PriceTable({ routes, cars, prices }) {
  return (
    <>
      {/* --- DESKTOP VIEW (Visible on md and up) --- */}
      <div className="hidden md:block border-t-[3px] border-black">
        <div className="grid items-end py-3 border-b border-gray-200"
          style={{ gridTemplateColumns: `1.8fr repeat(${cars.length}, 1fr)` }}>
          <div className="flex items-center gap-3 pl-4 sticky left-0 bg-white z-30">
            <div className="relative">
              <MapPin className="w-7 h-7 text-gray-800" strokeWidth={2.5} />
              <div className="absolute -top-1 -right-2 w-4 h-4 border-t-2 border-r-2 border-dotted border-gray-500 rounded-full" />
            </div>
            <span className="text-2xl font-[900] tracking-tighter text-gray-800 italic uppercase">ROUT</span>
          </div>
          {cars.map((car, i) => (
            <div key={i} className="text-center px-1">
              <div className="text-[12px] font-bold uppercase">{car.name}</div>
              <div className="text-[9px] font-bold text-gray-500 uppercase">{car.sub}</div>
            </div>
          ))}
        </div>

        {routes.map((route, rowIndex) => (
          <div
            key={rowIndex}
            className={`grid items-center ${rowIndex % 2 === 0
                ? "bg-[#015131] text-white"
                : "bg-white text-[#015131] border-b border-gray-100"
              }`}
            style={{ gridTemplateColumns: `1.8fr repeat(${cars.length}, 1fr)` }}
          >
            <div className="py-3 px-5 text-[14px] font-bold border-r border-current/20">{route}</div>
            {prices[rowIndex].map((p, i) => (
              <div key={i} className="py-3 text-center text-[15px] font-black italic border-r border-current/10 last:border-r-0">
                {p}/-
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* --- MOBILE VIEW (Visible on small screens) --- */}
      <div className="md:hidden space-y-4">
        <div className="flex items-center gap-2 border-b-2 border-black pb-2 mb-4">
          <MapPin className="w-5 h-5 text-[#015131]" />
          <span className="text-xl font-black italic">ROUTES & FARES</span>
        </div>

        {routes.map((route, rowIndex) => (
          <div key={rowIndex} className="border rounded-lg overflow-hidden shadow-sm">
            {/* Route Header */}
            <div className="bg-[#015131] text-white p-3 font-bold text-sm">
              {route}
            </div>
            {/* Price List inside Card */}
            <div className="divide-y divide-gray-100">
              {cars.map((car, colIndex) => (
                <div key={colIndex} className="flex justify-between items-center p-3 bg-white">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-700 uppercase">{car.name}</span>
                    <span className="text-[9px] text-gray-400">{car.sub}</span>
                  </div>
                  <div className="text-[#015131] font-black italic">
                    {prices[rowIndex][colIndex]}/-
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Shared Footer */}
      <div className="mt-8 border-t pt-4 text-center md:flex md:justify-between md:items-center">
        <div className="flex flex-wrap justify-center gap-4 text-sm font-bold text-[#015131] mb-4 md:mb-0">
          <span>🟢 +966 59 903 3573</span>
          <span>🟢 +966 59 670 4817</span>
        </div>
        <p className="text-[10px] text-gray-500 font-bold uppercase">All rates in Saudi Riyal</p>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────
const TaxiServices = () => {
  const router = useRouter();

  // null  → show vendor list
  // object → show price table for that vendor
  const [selectedVendor, setSelectedVendor] = useState(null);

  // ── VENDOR LIST ──────────────────────────────────────────────────
  if (!selectedVendor) {
    return (
     <div className="p-4 md:p-8 max-w-4xl mx-auto font-sans bg-white">
  {/* Back Button */}
  <button
    onClick={() => router.back()}
    className="flex items-center gap-2 text-gray-500 text-md font-semibold hover:text-[#015131] transition-colors mb-6"
  >
    <span className="text-xl font-bold">←</span>
    Back
  </button>

  {/* Header */}
  <div className="mb-6">
    <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
      Taxi Services
    </p>
    <h2 className="text-2xl md:text-3xl font-black italic text-[#015131]">
      Choose a Partner
    </h2>
    <p className="text-sm text-gray-500 mt-1">
      Select a vendor to view their routes and fares.
    </p>
  </div>

  {/* Vendor Cards */}
  <div className="space-y-4">
    {VENDORS.map((vendor) => (
      <VendorCard
        key={vendor.id}
        vendor={vendor}
        onClick={() => setSelectedVendor(vendor)}
      />
    ))}
  </div>
</div>
    );
  }

  // ── PRICE TABLE — vendor-specific routes/cars/prices ─────────────
  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto font-sans bg-white">
      {/* Back Button */}
      <button
        onClick={() => setSelectedVendor(null)}
        className="flex items-center gap-2 text-sm text-gray-500 mb-4 group hover:text-[#015131] transition-colors"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        {t("Back to Vendors")}
      </button>

      {/* Selected Vendor Banner */}
      <div className="flex items-center gap-3 mb-6 bg-[#015131]/5 border border-[#015131]/10 rounded-xl p-3">
        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 bg-gray-50 flex items-center justify-center">
          {selectedVendor.img ? (
            <img src={selectedVendor.img} alt={selectedVendor.name} className="w-full h-full object-contain" />
          ) : (
            <Building2 className="w-6 h-6 text-[#015131]/40" />
          )}
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-widest">Selected Vendor</p>
          <h3 className="text-[#015131] font-bold text-base">{selectedVendor.name}</h3>
        </div>
      </div>

      {/* Price Table — vendor's own routes/cars/prices */}
      <PriceTable
        routes={selectedVendor.routes}
        cars={selectedVendor.cars}
        prices={selectedVendor.prices}
      />
    </div>
  );
};

export default TaxiServices;