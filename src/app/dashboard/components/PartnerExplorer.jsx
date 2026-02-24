"use client";

import React, { useState, useMemo } from "react";
import { ArrowLeft, Car, MapPin, Building2, Search, Filter } from "lucide-react";
import { Card, CardContent } from "../ui/Card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badgeVariants";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

export function PartnerExplorer({ vehicles = [], cities = [], places = [], loading }) {
    const { t } = useTranslation();
    const router = useRouter();
    const [step, setStep] = useState("PARTNERS"); // PARTNERS | VEHICLES | ROUTES
    const [selectedPartner, setSelectedPartner] = useState(null);
    const [selectedVehicle, setSelectedVehicle] = useState(null);

    // Filters for Routes
    const [cityFilter, setCityFilter] = useState("all");
    const [placeFilter, setPlaceFilter] = useState("all");

    // Step 1: Group by Partner
    const partners = useMemo(() => {
        const map = new Map();
        vehicles.forEach(v => {
            if (!map.has(v.partner_name)) {
                map.set(v.partner_name, {
                    name: v.partner_name,
                    vehicleCount: 0,
                    image: v.vehicle_image // use first vehicle image as representative
                });
            }
            map.get(v.partner_name).vehicleCount++;
        });
        return Array.from(map.values());
    }, [vehicles]);

    // Step 2: Filter Vehicles for Partner
    const partnerVehicles = useMemo(() => {
        return vehicles.filter(v => v.partner_name === selectedPartner);
    }, [vehicles, selectedPartner]);

    // Step 3: Filterable Places/Routes
    const filteredPlaces = useMemo(() => {
        let result = places;
        if (cityFilter !== "all") {
            result = result.filter(p => p.city_id === parseInt(cityFilter));
        }
        if (placeFilter !== "all") {
            result = result.filter(p => p.id === parseInt(placeFilter));
        }
        return result;
    }, [places, cityFilter, placeFilter]);

    const availablePlacesForCity = useMemo(() => {
        if (cityFilter === "all") return places;
        return places.filter(p => p.city_id === parseInt(cityFilter));
    }, [places, cityFilter]);

    if (loading) return <div className="py-10 text-center text-gray-500">Loading partners...</div>;

    return (
        <div className="space-y-6">
            {/* Navigation Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {step !== "PARTNERS" && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                if (step === "ROUTES") setStep("VEHICLES");
                                else if (step === "VEHICLES") setStep("PARTNERS");
                            }}
                            className="text-[#0E3C2F] hover:bg-[#F2EDE3]"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {t("Back")}
                        </Button>
                    )}
                    <h3 className="text-lg font-bold text-[#0E3C2F]">
                        {step === "PARTNERS" && t("Choose a Partner")}
                        {step === "VEHICLES" && `${t("Vehicles by")} ${selectedPartner}`}
                        {step === "ROUTES" && `${t("Routes for")} ${selectedVehicle?.vehicle_name}`}
                    </h3>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {/* STEP 1: PARTNER LIST */}
                {step === "PARTNERS" && (
                    <motion.div
                        key="partners"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {partners.map((partner) => (
                            <Card
                                key={partner.name}
                                className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group border-gray-100"
                                onClick={() => {
                                    setSelectedPartner(partner.name);
                                    setStep("VEHICLES");
                                }}
                            >
                                <div className="relative h-48 bg-gray-50 flex items-center justify-center">
                                    {partner.image ? (
                                        <img
                                            src={`${process.env.NEXT_PUBLIC_BASE_IMAGE_URL_LIVE}${partner.image}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            alt={partner.name}
                                        />
                                    ) : (
                                        <Building2 className="w-16 h-16 text-gray-300" />
                                    )}
                                    <div className="absolute top-3 right-3">
                                        <Badge className="bg-[#0E3C2F] text-white">
                                            {partner.vehicleCount} {t("Vehicles")}
                                        </Badge>
                                    </div>
                                </div>
                                <CardContent className="p-5">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-bold text-[#0E3C2F] text-lg">{partner.name}</h4>
                                            <p className="text-sm text-gray-500">{t("Verified Service Provider")}</p>
                                        </div>
                                        <ArrowLeft className="w-5 h-5 rotate-180 text-[#C7A76C]" />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </motion.div>
                )}

                {/* STEP 2: VEHICLE LIST */}
                {step === "VEHICLES" && (
                    <motion.div
                        key="vehicles"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {partnerVehicles.map((v) => (
                            <Card
                                key={v.id}
                                className="overflow-hidden hover:shadow-lg transition-all cursor-pointer border-gray-100"
                                onClick={() => {
                                    setSelectedVehicle(v);
                                    setStep("ROUTES");
                                }}
                            >
                                <div className="relative h-48 bg-gray-50">
                                    <img
                                        src={v.vehicle_image ? `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL_LIVE}${v.vehicle_image}` : "/fallback-image.png"}
                                        className="w-full h-full object-cover"
                                        alt={v.vehicle_name}
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 p-4">
                                        <h4 className="text-white font-bold">{v.vehicle_name}</h4>
                                    </div>
                                </div>
                                <CardContent className="p-5">
                                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                        <div className="flex items-center gap-1">
                                            <Car className="w-4 h-4 text-[#C7A76C]" />
                                            <span>{v.ride_type_name}</span>
                                        </div>
                                    </div>
                                    <Button className="w-full bg-[#0E3C2F] text-white">
                                        {t("Show Routes")}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </motion.div>
                )}

                {/* STEP 3: ROUTES WITH FILTERS */}
                {step === "ROUTES" && (
                    <motion.div
                        key="routes"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        {/* Filter Panel */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                            <div>
                                <label className="block text-sm font-bold text-[#0E3C2F] mb-2 flex items-center gap-2">
                                    <Search className="w-4 h-4" /> {t("Select City")}
                                </label>
                                <select
                                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0E3C2F]/20"
                                    value={cityFilter}
                                    onChange={(e) => {
                                        setCityFilter(e.target.value);
                                        setPlaceFilter("all");
                                    }}
                                >
                                    <option value="all">{t("All Cities")}</option>
                                    {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-[#0E3C2F] mb-2 flex items-center gap-2">
                                    <Filter className="w-4 h-4" /> {t("Select Place")}
                                </label>
                                <select
                                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0E3C2F]/20"
                                    value={placeFilter}
                                    onChange={(e) => setPlaceFilter(e.target.value)}
                                >
                                    <option value="all">{t("All Places")}</option>
                                    {availablePlacesForCity.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Routes List */}
                        {filteredPlaces.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredPlaces.map(place => (
                                    <Card key={place.id} className="p-4 hover:border-[#C7A76C] transition-colors cursor-pointer group">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-[#F2EDE3] rounded-full flex items-center justify-center text-[#C7A76C]">
                                                    <MapPin className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-[#0E3C2F]">{place.name}</p>
                                                    <p className="text-xs text-gray-500">{cities.find(c => c.id === place.city_id)?.name}</p>
                                                </div>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="group-hover:bg-[#0E3C2F] group-hover:text-white"
                                                onClick={() => router.push('/dashboard/ComingSoon')}
                                            >
                                                {t("Book Route")}
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                                <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <p className="text-gray-500 font-medium">{t("No routes found for these filters.")}</p>
                                <Button variant="link" className="text-[#C7A76C]" onClick={() => { setCityFilter("all"); setPlaceFilter("all") }}>
                                    {t("Reset Filters")}
                                </Button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
