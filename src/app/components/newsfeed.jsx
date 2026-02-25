"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getNewsFeed } from "@/lib/api";

export default function Newsfeed({ limit }) {
  const [apiNews, setApiNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await getNewsFeed();
        if (response?.success && response?.data) {
          setApiNews(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch news feed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const displayItems = limit ? apiNews.slice(0, limit) : apiNews;

  return (
    <section className="py-24 bg-[#f3f3f3]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[6px] text-gray-500 mb-4 uppercase">
            News Feed
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900">
            Latest Updates & Travel Tips
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {!loading && displayItems.map((item) => (
            <Link
              href={`/newsfeed/${item.id}`}
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 block group"
            >
              {/* Image */}
              <div className="h-[220px] overflow-hidden rounded-t-2xl relative">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {(item.date || item.created_at) && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-[#0E3C2F]">
                    {item.date || item.created_at}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-snug group-hover:text-[#0E3C2F] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {item.heading || item.description}
                </p>
                <div className="mt-4 flex items-center text-[#0E3C2F] text-xs font-bold gap-2">
                  Read More
                  <span className="text-lg transition-transform group-hover:translate-x-1">›</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
