"use client";
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Newsfeed from "../components/newsfeed";
import { motion } from "framer-motion";

export default function NewsFeedPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-[#0D3C34]">
                {/* Background Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/madinah1.jfif"
                        alt="Hero Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D3C34] to-transparent"></div>
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-white/70 tracking-[8px] uppercase text-sm mb-4"
                    >
                        Stay Updated
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-serif text-white mb-6"
                    >
                        News & Travel Feed
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/80 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        Discover the latest news, travel tips, and spiritual guides for your sacred journey to the Two Holy Cities.
                    </motion.p>
                </div>
            </section>

            {/* News Feed Items */}
            <Newsfeed />

            <Footer />
        </div>
    );
}
