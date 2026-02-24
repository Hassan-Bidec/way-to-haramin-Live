"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../../lib/i18n";

export default function Navbar() {
    const { i18n } = useTranslation();
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const savedLang = localStorage.getItem("i18nextLng") || "en";
        if (i18n && typeof i18n.changeLanguage === "function") {
            i18n.changeLanguage(savedLang);
            document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
            document.documentElement.lang = savedLang;
        }
    }, [i18n]);

    const handleLanguageChange = (e) => {
        const lang = e.target.value;
        if (i18n && typeof i18n.changeLanguage === "function") {
            i18n.changeLanguage(lang);
            localStorage.setItem("i18nextLng", lang);
            document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
            document.documentElement.lang = lang;
        }
    };

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Our News", href: "/newsfeed" },
        { label: "Contact Us", href: "/contact" },
    ];

    return (
        <nav className="w-full bg-[#0D3C34] text-white py-3 px-6 md:px-12 z-50 relative">
            <div className="flex items-center justify-between">
                {/* Left — Logo + Brand */}
                <Link href="/" className="flex items-center gap-3 flex-shrink-0">
                    <img
                        src="/logo11.png"
                        alt="Way To Haramain Logo"
                        className="h-12 max-h-full w-auto object-contain rounded"
                    />
                </Link>

                {/* Center — Nav links (desktop) */}
                <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors duration-200 pb-0.5 ${isActive
                                    ? "text-white border-b-2 border-white"
                                    : "text-gray-300 hover:text-white hover:border-b-2 hover:border-white/60"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right — Language Dropdown + Hamburger */}
                <div className="flex items-center gap-3">
                    {/* Language Dropdown — same as original Hero implementation */}
                    <div className="relative w-28 md:w-32">
                        <select
                            value={i18n.language?.split("-")[0] || "en"}
                            onChange={handleLanguageChange}
                            className="w-full h-10 px-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#0E3C2F] cursor-pointer"
                        >
                            <option value="en">English</option>
                            <option value="ar">Arabic</option>
                        </select>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {menuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden mt-3 flex flex-col gap-3 pb-2 border-t border-white/20 pt-3">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={`text-sm font-medium px-1 py-1 transition-colors ${isActive ? "text-white font-bold" : "text-gray-300 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            )}
        </nav>
    );
}
