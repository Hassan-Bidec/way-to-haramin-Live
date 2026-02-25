"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getNewsFeed } from "@/lib/api";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, User, Share2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function NewsDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { t } = useTranslation();
    const id = parseInt(params.id);

    const [newsItem, setNewsItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                const response = await getNewsFeed();
                if (response?.success && response?.data) {
                    const foundItem = response.data.find(item => item.id === id);
                    if (foundItem) {
                        setNewsItem(foundItem);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch news feed", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 text-[#0E3C2F]">
                Loading...
            </div>
        );
    }

    if (!newsItem) {
        return (
            <div className="min-h-screen  flex flex-col items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6"
                >
                    <div className="w-24 h-24 bg-[#f3f3f3] rounded-full flex items-center justify-center mx-auto">
                        <Clock className="w-12 h-12 text-[#C7A76C] animate-pulse" />
                    </div>
                    <h1 className="text-4xl font-bold text-[#0E3C2F]">{t("Coming Soon")}</h1>
                    <p className="text-gray-500 max-w-md mx-auto">
                        {t("We are currently preparing full details for this news item. Please stay tuned for updates!")}
                    </p>
                    <button
                        onClick={() => router.push('/newsfeed')}
                        className="px-8 py-3 bg-[#0E3C2F] text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold"
                    >
                        {t("Back to NewsFeed")}
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-4xl mx-auto px-6 py-12">
                {/* Navigation */}
                <button
                    onClick={() => router.push('/newsfeed')}
                    className="flex items-center gap-2 text-[#0E3C2F] font-semibold mb-8 hover:translate-x-1 transition-transform group"
                >
                    <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    {t("Back to NewsFeed")}
                </button>

                {/* Article Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] overflow-hidden max-w-[90%] md:max-w-[1600px] mx-auto"
                >
                    {/* Main Image */}
                    <div className="h-[400px] md:h-[500px] relative">
                        <img
                            src={newsItem.image_url}
                            alt={newsItem.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <div className="flex gap-4 mb-4">
                                <span className="bg-[#C7A76C] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                                    Travel Guide
                                </span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-serif text-white leading-tight">
                                {newsItem.title}
                            </h1>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500">
                                <Calendar className="w-4 h-4 text-[#C7A76C]" />
                                <span className="text-sm">{newsItem.created_at || newsItem.date || "Just Now"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500">
                                <Share2 className="w-4 h-4 text-[#C7A76C]" />
                                <span className="text-sm">Share Article</span>
                            </div>
                        </div>

                        {/* Article Content */}
                        <div className="article-content space-y-6">
                            <p className="text-xl text-gray-700 leading-relaxed font-medium italic border-l-4 border-[#C7A76C] pl-6">
                                {newsItem.heading}
                            </p>
                            <div className="text-lg text-gray-600 leading-relaxed space-y-6">
                                {(newsItem.description || "").split('. ').filter(Boolean).map((para, i) => (
                                    <p key={i}>{para}.</p>
                                ))}
                            </div>
                        </div>

                        {/* Author Footer */}
                        <div className="mt-12 p-8 bg-[#f3f3f3] rounded-2xl flex items-center gap-6">
                            <div className="w-16 h-16 bg-[#0E3C2F] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                W
                            </div>
                            <div>
                                <p className="font-bold text-[#0E3C2F] text-lg">Ways To Haramain Editorial</p>
                                <p className="text-gray-500 text-sm">Providing authentic guidance and latest travel updates for pilgrims worldwide.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </main>

            <Footer />

            <style jsx>{`
        .article-content p {
          margin-bottom: 1.5rem;
        }
      `}</style>
        </div>
    );
}
