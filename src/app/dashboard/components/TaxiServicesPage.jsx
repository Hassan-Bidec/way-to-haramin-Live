"use client";

import { useState } from "react";
import { ArrowLeft, Star, MapPin, Phone, Building2, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA  —  Replace with axios.get("API_LINK") when API is ready
// ─────────────────────────────────────────────────────────────────────────────

/** @type {{ id: number, name: string, img: string, description: string, phone: string, rating: number, reviews: number }[]} */
const VENDORS = [
    {
        id: 1,
        name: "Makkah Taxi Services",
        img: "/vendor1.png",
        description: "Reliable and comfortable taxi service throughout Makkah.",
        phone: "+966 50 123 4567",
        rating: 4.8,
        reviews: 320,
    },
    {
        id: 2,
        name: "Madinah Elite Transport",
        img: "/vendor2.png",
        description: "Premium transport solutions for pilgrims in Madinah.",
        phone: "+966 55 987 6543",
        rating: 4.6,
        reviews: 210,
    },
    {
        id: 3,
        name: "Al-Haramain Rides",
        img: "/vendor3.png",
        description: "Serving hajj and umrah pilgrims since 2005 with professional drivers.",
        phone: "+966 59 654 3210",
        rating: 4.9,
        reviews: 540,
    },
    {
        id: 4,
        name: "Jeddah Gateway Cabs",
        img: "/vendor4.png",
        description: "Fast airport-to-hotel transfers and city tours around Jeddah.",
        phone: "+966 58 111 2233",
        rating: 4.5,
        reviews: 180,
    },
];

/** @type {Record<number, { id: number, name: string, img: string, description: string }[]>} */
const ROUTES_BY_VENDOR = {
    1: [
        { id: 101, name: "Airport to Haram", img: "/route1.png", description: "Comfortable ride with AC and experienced driver." },
        { id: 102, name: "Haram to Hotel", img: "/route2.png", description: "Quick shuttle from Masjid Al-Haram to your hotel." },
        { id: 103, name: "Makkah Ziyarat Tour", img: "/route3.png", description: "Full-day guided ziyarat tour across Makkah." },
        { id: 104, name: "Makkah to Madinah", img: "/route4.png", description: "Inter-city transfer with luxury vehicle options." },
    ],
    2: [
        { id: 201, name: "Madinah Airport Pickup", img: "/route1.png", description: "Fast and reliable pickup from Prince Mohammad bin Abdulaziz Airport." },
        { id: 202, name: "Masjid Nabawi Drop", img: "/route2.png", description: "Direct drop-off at Masjid Nabawi with luggage assistance." },
        { id: 203, name: "Madinah Ziyarat Tour", img: "/route3.png", description: "Guided tour of Madinah's holy sites." },
        { id: 204, name: "Madinah to Makkah", img: "/route4.png", description: "Comfortable inter-city ride with prayer stops." },
    ],
    3: [
        { id: 301, name: "Jeddah Airport to Makkah", img: "/route1.png", description: "The most popular pilgrim transfer route." },
        { id: 302, name: "Jeddah Airport to Madinah", img: "/route2.png", description: "Long-distance transfer with experienced drivers." },
        { id: 303, name: "Makkah Hotel to Haram", img: "/route3.png", description: "Convenient shuttle to Al-Masjid Al-Haram." },
    ],
    4: [
        { id: 401, name: "Jeddah City Tour", img: "/route1.png", description: "Explore Jeddah's top attractions with our local guides." },
        { id: 402, name: "King Abdulaziz Airport Transfer", img: "/route2.png", description: "On-time airport pickup and drop-off." },
        { id: 403, name: "Jeddah to Taif", img: "/route3.png", description: "Scenic mountain route to Taif city." },
        { id: 404, name: "Jeddah Hotel Shuttle", img: "/route4.png", description: "Hourly hotel-to-city-centre shuttle service." },
    ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function ImageWithFallback({ src, alt, className }) {
    const [errored, setErrored] = useState(false);
    if (errored || !src) {
        return (
            <div className={`${className} bg-[#0D3C34]/10 flex items-center justify-center`}>
                <Building2 className="w-8 h-8 text-[#0D3C34]/40" />
            </div>
        );
    }
    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setErrored(true)}
        />
    );
}

/** Vendor card — horizontal layout matching existing Service.jsx card style */
function VendorCard({ vendor, onClick }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClick}
            className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer border border-gray-100 group"
        >
            {/* Image */}
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                <ImageWithFallback
                    src={vendor.img}
                    alt={vendor.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Details */}
            <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0D3C34] flex-shrink-0" />
                    <h3 className="text-[#0D3C34] text-base md:text-lg font-semibold truncate">
                        {vendor.name}
                    </h3>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {vendor.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1 bg-[#C7A76C]/10 px-2 py-0.5 rounded-lg">
                        <Star className="w-3.5 h-3.5 text-[#C7A76C] fill-[#C7A76C]" />
                        <span className="text-sm text-[#0D3C34] font-medium">{vendor.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-xs text-gray-500">({vendor.reviews} reviews)</span>
                </div>

                {/* Phone */}
                <span className="text-sm text-gray-600 flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-[#0D3C34]" />
                    {vendor.phone}
                </span>
            </div>

            {/* Arrow indicator */}
            <ChevronRight className="w-5 h-5 text-gray-400 self-center flex-shrink-0 group-hover:translate-x-1 transition-transform" />
        </motion.div>
    );
}

/** Route card — same horizontal design, lighter accent */
function RouteCard({ route }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100"
        >
            {/* Image */}
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                <ImageWithFallback
                    src={route.img}
                    alt={route.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Details */}
            <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0D3C34] flex-shrink-0" />
                    <h3 className="text-[#0D3C34] text-base md:text-lg font-semibold truncate">
                        {route.name}
                    </h3>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed mt-0.5">
                    {route.description}
                </p>
            </div>
        </motion.div>
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────────────────

/**
 * TaxiServicesPage
 *
 * API integration guide:
 *   - Replace VENDORS array with: const res = await axios.get("API_LINK/vendors"); setVendors(res.data);
 *   - Replace ROUTES_BY_VENDOR lookup with: const res = await axios.get(`API_LINK/vendors/${vendorId}/routes`); setRoutes(res.data);
 */
export default function TaxiServicesPage() {
    // null = showing vendors, number = showing routes for that vendor id
    const [selectedVendor, setSelectedVendor] = useState(null);

    // Vendors list  — swap with API data when ready
    const vendors = VENDORS;

    // Routes for selected vendor  — swap with API data when ready
    const routes = selectedVendor ? ROUTES_BY_VENDOR[selectedVendor.id] ?? [] : [];

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto font-sans">
            <AnimatePresence mode="wait">

                {/* ── VENDORS VIEW ── */}
                {!selectedVendor && (
                    <motion.div
                        key="vendors"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Header */}
                        <div className="mb-6">
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
                                Taxi Services
                            </p>
                            <h2 className="text-2xl md:text-3xl font-bold text-[#0D3C34]">
                                Choose a Service Provider
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Select a vendor to view available routes.
                            </p>
                        </div>

                        {/* Vendor Cards */}
                        <div className="space-y-4">
                            {vendors.map((vendor) => (
                                <VendorCard
                                    key={vendor.id}
                                    vendor={vendor}
                                    onClick={() => setSelectedVendor(vendor)}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* ── ROUTES VIEW ── */}
                {selectedVendor && (
                    <motion.div
                        key="routes"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Back Button */}
                        <button
                            onClick={() => setSelectedVendor(null)}
                            className="flex items-center gap-2 text-sm text-gray-500 mb-6 group hover:text-[#0D3C34] transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Vendors
                        </button>

                        {/* Selected Vendor Summary */}
                        <div className="flex items-center gap-3 mb-6 bg-[#0D3C34]/5 rounded-xl p-4 border border-[#0D3C34]/10">
                            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                                <ImageWithFallback
                                    src={selectedVendor.img}
                                    alt={selectedVendor.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-[#0D3C34]">{selectedVendor.name}</h2>
                                <p className="text-xs text-gray-500">{routes.length} routes available</p>
                            </div>
                        </div>

                        {/* Route Cards */}
                        {routes.length > 0 ? (
                            <div className="space-y-4">
                                {routes.map((route) => (
                                    <RouteCard key={route.id} route={route} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 text-gray-400">
                                <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                <p className="font-medium">No routes available for this vendor.</p>
                            </div>
                        )}
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
}
