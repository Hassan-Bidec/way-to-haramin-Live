"use client";

import Link from "next/link";
import { LuMoveRight } from "react-icons/lu";

import React, { useEffect, useState } from "react";
import { useAuthStore } from "@/lib/useAuthStore";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import "../../lib/i18n";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const { user } = useAuthStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  useEffect(() => {
    const savedLang = localStorage.getItem("i18nextLng") || "en";
    if (i18n && typeof i18n.changeLanguage === "function") {
      i18n.changeLanguage(savedLang);
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLang;
    }

    // Fetch slides from API
    fetch("https://waytoharamain.com/backend/api/home-page")
      .then((res) => res.json())
      .then((data) => {
        if (data.status && data.data) {
          const formattedSlides = data.data.map((slide) => ({
            image: `https://waytoharamain.com/backend/${slide.banner}`,
            title: slide.title,
            subTitle: slide.sub_title,
            description: slide.description,
          }));
          setSlides(formattedSlides);
        }
      })
      .catch((err) => console.error("API fetch error:", err));

    // Auto slide every 5s
    const interval = setInterval(() => {
      if (slides.length) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [i18n, slides.length]);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    if (i18n && typeof i18n.changeLanguage === "function") {
      i18n.changeLanguage(lang);
      localStorage.setItem("i18nextLng", lang);
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    }
  };

  const isArabic = i18n.language?.startsWith("ar");

  if (!slides.length) {
    return (
      <div className="relative w-full aspect-[1350/800] min-h-[400px] flex items-center justify-center md:justify-start px-6 md:px-12 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 w-full h-full bg-gray-800 animate-pulse" />
        <div className="relative z-10 flex flex-col items-center md:items-start w-full max-w-2xl">
          <div className="h-4 w-32 bg-gray-700/50 rounded mb-4 animate-pulse" />
          <div className="h-12 w-full md:w-3/4 bg-gray-700/50 rounded mb-6 animate-pulse" />
          <div className="h-16 w-full md:w-1/2 bg-gray-700/50 rounded mb-8 animate-pulse" />
          <div className="flex gap-4">
            <div className="h-12 w-32 bg-gray-700/50 rounded-md animate-pulse" />
            <div className="h-12 w-40 bg-gray-700/50 rounded-md animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  const current = slides[currentSlide];

  return (
    <div className="relative w-full aspect-[1350/800] bg-black min-h-[400px] flex items-center justify-center md:justify-start px-6 md:px-12 overflow-hidden">
      {/* Slider */}
      <AnimatePresence mode="sync">
        {slides.map((slide, index) =>
          index === currentSlide ? (
            <motion.img
              key={index}
              src={slide.image}
              alt={slide.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 object-cover md:w-full h-full"
            />
          ) : null
        )}
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-5"></div>


      {/* Hero Content */}
      <div
        className={`relative z-10 text-white flex flex-col items-center md:items-start text-center md:text-left ${isArabic ? "md:items-end md:text-right" : ""
          }`}
      >
        <p className="tracking-widest uppercase text-sm mb-2">
          {t(current.subTitle)}
        </p>

        <h1 className="text-4xl md:text-6xl mb-4">
          {isArabic ? (
            `${t(current.title)}`
          ) : (
            <>
              {t(current.title)}
            </>
          )}
        </h1>

        <span className="mb-6 max-w-md md:max-w-2xl text-gray-300 hidden md:block">
          {t(current.description)}
        </span>

        <div className="flex flex-col md:flex-row items-center gap-2 mb-6 mt-5 hidden md:block">
          <img
            src="/Ellipse.png"
            alt="trusted clients"
            className="w-20 h-auto rounded-full"
          />
          <span className="text-sm text-gray-300">
            {t("Trusted by")} <span className="font-semibold">{t("500+ clients")}</span>{" "}
            {t("all over the world")}
          </span>
        </div>

        <div className="flex flex-row gap-4 justify-center md:justify-start flex-nowrap overflow-x-auto">
          {user?.id ? (
            <button
              onClick={() => router.push("/dashboard")}
              className="bg-white text-black px-4 py-2 cursor-pointer rounded-md font-medium hover:bg-gray-100 transition min-w-[100px] hidden md:block"
            >
              {t("Dashboard")}
            </button>
          ) : (
            <button
              onClick={() => router.push("/auth")}
              className="bg-white text-black px-4 py-2 cursor-pointer rounded-md font-medium hover:bg-gray-100 transition min-w-[100px] hidden md:block"
            >
              {t("User login")}
            </button>
          )}

          <div className="flex gap-3 flex-wrap">
            {/* {user?.id ? (
              <Link
                href="/dashboard"
                className="flex text-gray-300 items-center gap-2 border border-white px-4 py-2 rounded-md font-medium hover:bg-white hover:text-black transition whitespace-nowrap justify-center min-w-[120px]"
              >
                {t("Dashboard")} <LuMoveRight />
              </Link>
            ) : ( */}
            <>
              <Link
                href="/vendor"
                className="flex text-gray-300 items-center gap-2 border border-white px-4 py-2 rounded-md font-medium hover:bg-white hover:text-black transition whitespace-nowrap justify-center min-w-[120px]"
              >
                {t("Register as Vendor")} <LuMoveRight />
              </Link>

              {!user?.id && (<Link
                href="/dashboard"
                className="flex text-gray-300 items-center gap-2 border border-white px-4 py-2 rounded-md font-medium hover:bg-white hover:text-black transition whitespace-nowrap justify-center min-w-[140px]"
              >
                {t("Guest Login")} <LuMoveRight />
              </Link>
              )}

              {user?.id ? (
                <button
                  onClick={() => router.push("/dashboard")}
                  className="bg-white text-black px-4 py-2 cursor-pointer rounded-md font-medium hover:bg-gray-100 transition min-w-[100px] md:hidden block"
                >
                  {t("Dashboard")}
                </button>
              ) : (
                <button
                  onClick={() => router.push("/auth")}
                  className="bg-white text-black px-4 py-2 cursor-pointer rounded-md font-medium hover:bg-gray-100 transition min-w-[100px] md:hidden block"
                >
                  {t("User login")}
                </button>
              )}
            </>
            {/* )} */}
          </div>

        </div>
      </div>
    </div>
  );
}
