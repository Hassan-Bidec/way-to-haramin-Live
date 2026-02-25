"use client";

import { useState, useEffect } from "react";
import { t } from "i18next";
import { ArrowLeft, MapPin, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";
import { getAllServiceProviders, getRoutesPricingByPartner, bookTaxiRoute } from "@/lib/api";


function VendorCard({ vendor, onClick }) {
  const [imgError, setImgError] = useState(false);
  console.log("Rendering VendorCard for:", vendor); // Debug log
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
        {/* <p className="text-xs text-gray-400 mt-1 italic">
          {vendor.routes.length} routes available
        </p> */}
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
function PriceTable({ routes, cars, prices, onBookRoute, bookingLoadingId, routeFilter, setRouteFilter }) {
  console.log("Rendering PriceTable with:", { routes, cars, prices });
  return (
    <>
      {/* --- ROUTE FILTER --- */}
      <div className="mb-4">
        <input
          type="text"
          value={routeFilter}
          onChange={(e) => setRouteFilter(e.target.value)}
          placeholder="Search routes..."
          className="border border-gray-300 rounded-lg p-3 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-[#015131] transition-shadow text-sm"
        />
      </div>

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

        {routes.map((route, rowIndex) => {
          if (routeFilter && route?.name && !route.name.toLowerCase().includes(routeFilter.toLowerCase())) return null;

          return (
            <div
              key={rowIndex}
              className={`grid items-center ${rowIndex % 2 === 0
                ? "bg-[#015131] text-white"
                : "bg-white text-[#015131] border-b border-gray-100"
                }`}
              style={{ gridTemplateColumns: `1.8fr repeat(${cars.length}, 1fr)` }}
            >
              <div className="py-3 px-5 border-r border-current/20 flex flex-col items-start justify-center gap-2">
                <span className="text-[14px] font-bold">{route.name}</span>
                <button
                  disabled={bookingLoadingId === (route.slot_id || rowIndex + 1)}
                  onClick={() => onBookRoute(route.slot_id || rowIndex + 1)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded transition-colors disabled:opacity-50 ${rowIndex % 2 === 0
                    ? "bg-white text-[#015131] hover:bg-gray-100"
                    : "bg-[#015131] text-white hover:bg-[#015131]/80"
                    }`}
                >
                  {bookingLoadingId === (route.slot_id || rowIndex + 1) ? "Booking..." : "Book Now"}
                </button>
              </div>
              {prices[rowIndex]?.map((p, i) => (
                <div key={i} className="py-3 px-1 text-center border-r border-current/10 last:border-r-0 flex flex-col items-center justify-center min-h-[80px]">
                  {p ? (
                    <>
                      <span className="text-[15px] font-black italic">{p.price}/-</span>
                      {p.display_type && (
                        <span className="text-[10px] text-[#C7A76C] font-bold uppercase mt-1 not-italic leading-tight">
                          {p.display_type}
                        </span>
                      )}
                      {p.description && (
                        <span className="text-[9px] opacity-70 mt-0.5 not-italic leading-tight line-clamp-2" title={p.description}>
                          {p.description}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-[15px] font-black italic">-</span>
                  )}
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* --- MOBILE VIEW (Visible on small screens) --- */}
      <div className="md:hidden space-y-4">
        <div className="flex items-center gap-2 border-b-2 border-black pb-2 mb-4">
          <MapPin className="w-5 h-5 text-[#015131]" />
          <span className="text-xl font-black italic">ROUTES & FARES</span>
        </div>

        {routes.map((route, rowIndex) => {
          if (routeFilter && route?.name && !route.name.toLowerCase().includes(routeFilter.toLowerCase())) return null;

          return (
            <div key={rowIndex} className="border rounded-lg overflow-hidden shadow-sm">
              {/* Route Header */}
              <div className="bg-[#015131] text-white p-3 font-bold text-sm flex justify-between items-center">
                <span>{route.name}</span>
                <button
                  disabled={bookingLoadingId === (route.slot_id || rowIndex + 1)}
                  onClick={() => onBookRoute(route.slot_id || rowIndex + 1)}
                  className="text-[10px] font-bold px-3 py-1.5 rounded transition-colors disabled:opacity-50 bg-white text-[#015131] hover:bg-gray-100"
                >
                  {bookingLoadingId === (route.slot_id || rowIndex + 1) ? "Booking..." : "Book Now"}
                </button>
              </div>
              {/* Price List inside Card */}
              <div className="divide-y divide-gray-100">
                {cars.map((car, colIndex) => {
                  const p = prices[rowIndex][colIndex];
                  return (
                    <div key={colIndex} className="flex justify-between items-center p-3 bg-white">
                      <div className="flex flex-col pr-4">
                        <span className="text-[11px] font-bold text-gray-700 uppercase">{car.name}</span>
                        <span className="text-[9px] text-gray-400">{car.sub}</span>
                        {p && p.display_type && <span className="text-[10px] text-[#C7A76C] font-bold uppercase mt-1">{p.display_type}</span>}
                        {p && p.description && <span className="text-[9px] text-gray-400 leading-tight mt-0.5 max-w-[200px]">{p.description}</span>}
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="text-[#015131] font-black italic">
                          {p ? p.price + '/-' : '-'}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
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

  const [serviceProviders, setServiceProviders] = useState([]);
  const [loadingProviders, setLoadingProviders] = useState(true);

  // null  → show vendor list
  // object → show price table for that vendor
  const [selectedVendor, setSelectedVendor] = useState(null);

  const [routes, setRoutes] = useState([]);
  const [cars, setCars] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loadingPricing, setLoadingPricing] = useState(false);

  const [bookingLoadingId, setBookingLoadingId] = useState(null);
  const [routeFilter, setRouteFilter] = useState("");

  const handleBookRoute = async (slotId) => {
    try {
      setBookingLoadingId(slotId);
      const res = await bookTaxiRoute({ slot_id: slotId });

      if (res?.status === true || res?.status === "true") {
        const successMsg = typeof res?.message === "string" ? res.message : "Route booked successfully.";
        alert(successMsg);
      } else {
        let errorMsg = "Failed to book route. Please try again.";
        if (res?.message) {
          if (typeof res.message === "object") {
            errorMsg = Object.values(res.message).flat()[0] || errorMsg;
          } else if (typeof res.message === "string") {
            errorMsg = res.message;
          }
        }
        alert(errorMsg);
      }
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Network error: Failed to book route.");
    } finally {
      setBookingLoadingId(null);
    }
  };

  // 🔹 STEP 3: Fetch service providers on mount
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        setLoadingProviders(true);
        const response = await getAllServiceProviders();
        if (response?.stauts && response?.data) {
          const mappedProviders = response.data.map((v) => ({
            id: v.id,
            name: v.business_name,
            description: v.address || "",
            img: v.image ? `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL_LIVE}${v.image}` : "",
            routes: [] // dummy compliance
          }));
          setServiceProviders(mappedProviders);
        }
      } catch (error) {
        console.error("Failed to fetch service providers", error);

        // Safely extract error message if available
        let errorMsg = "Failed to load service providers. Please check your connection.";
        if (error?.response?.data?.message) {
          const msg = error.response.data.message;
          if (typeof msg === "object") {
            errorMsg = Object.values(msg).flat()[0] || errorMsg;
          } else if (typeof msg === "string") {
            errorMsg = msg;
          }
        }
        alert(errorMsg);
      } finally {
        setLoadingProviders(false);
      }
    };
    fetchProviders();
  }, []);

  // 🔹 STEP 4: Fetch pricing when selectedVendor changes
  useEffect(() => {
    console.log("🟢 useEffect triggered");
    console.log("👉 selectedVendor:", selectedVendor);

    if (selectedVendor) {
      const fetchPricing = async () => {
        try {
          console.log("📡 Calling API with ID:", selectedVendor.id);

          setLoadingPricing(true);

          const response = await getRoutesPricingByPartner(selectedVendor.id);

          console.log("📦 Full API Response:", response);

          if (response?.status && response?.data) {
            const data = response.data;

            console.log("📊 API Data:", data);
            console.log("🚗 Vehicles:", data.vehicles);
            console.log("🛣 Rows:", data.rows);

            const mappedRoutes = [];
            const mappedCars = [];
            const mappedPrices = [];

            // 🔹 Convert vehicles -> cars
            if (data.vehicles && data.vehicles.length > 0) {
              data.vehicles.forEach(v => {
                console.log("Processing vehicle:", v);

                mappedCars.push({
                  id: v.id,
                  name: v.name,
                  sub: v.model || v.type || ""
                });
              });
            }

            console.log("✅ Mapped Cars:", mappedCars);

            // 🔹 Convert routes & prices
            if (data.rows && data.rows.length > 0) {
              data.rows.forEach((row, rowIndex) => {
                console.log(`➡ Processing row ${rowIndex}:`, row);

                mappedRoutes.push({
                  name: row.route_name,
                  slot_id: row.id
                });

                const rowPrices = mappedCars.map(car => {
                  console.log("Checking car ID:", car.id);
                  console.log("Row vehicles object:", row.vehicles);

                  const vehicleDetail = row.vehicles?.[car.id];

                  console.log("Matched vehicle detail:", vehicleDetail);

                  if (vehicleDetail) {
                    return {
                      price: vehicleDetail.price,
                      description: vehicleDetail.description || "",
                      display_type: vehicleDetail.display_type || ""
                    };
                  }

                  return null;
                });

                console.log("💰 Row Prices:", rowPrices);

                mappedPrices.push(rowPrices);
              });
            }

            console.log("🛣 Final Routes:", mappedRoutes);
            console.log("🚘 Final Cars:", mappedCars);
            console.log("💵 Final Prices:", mappedPrices);

            setRoutes(mappedRoutes);
            setCars(mappedCars);
            setPrices(mappedPrices);
          } else {
            console.log("❌ API response invalid structure");
            alert("Invalid vendor pricing data returned by API.");
          }
        } catch (error) {
          console.error("❌ Failed to fetch routes and pricing", error);

          let errorMsg = "Failed to load vendor pricing. Please check your connection.";
          if (error?.response?.data?.message) {
            const msg = error.response.data.message;
            if (typeof msg === "object") {
              errorMsg = Object.values(msg).flat()[0] || errorMsg;
            } else if (typeof msg === "string") {
              errorMsg = msg;
            }
          }
          alert(errorMsg);
        } finally {
          setLoadingPricing(false);
          console.log("🔄 Loading finished");
        }
      };

      fetchPricing();
    } else {
      console.log("⚠ No selectedVendor. Resetting state.");

      setRoutes([]);
      setCars([]);
      setPrices([]);
    }
  }, [selectedVendor]);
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
          {loadingProviders ? (
            <div className="text-center text-[#015131] p-4 font-bold">Loading vendors...</div>
          ) : serviceProviders.length > 0 ? (
            serviceProviders.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                onClick={() => setSelectedVendor(vendor)}
              />
            ))
          ) : (
            <div className="text-center text-gray-400 p-4">No providers found.</div>
          )}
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
      {loadingPricing ? (
        <div className="text-center text-[#015131] p-8 font-bold">Loading pricing...</div>
      ) : routes.length > 0 ? (
        <PriceTable
          routes={routes}
          cars={cars}
          prices={prices}
          onBookRoute={handleBookRoute}
          bookingLoadingId={bookingLoadingId}
          routeFilter={routeFilter}
          setRouteFilter={setRouteFilter}
        />
      ) : (
        <div className="text-center text-gray-400 p-8">No pricing available for this partner.</div>
      )}
    </div>
  );
};

export default TaxiServices;