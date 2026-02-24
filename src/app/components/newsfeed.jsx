import React from "react";
import Link from "next/link";

export const newsItems = [
  {
    id: 1,
    title: "A Soulful Guide to Every Step of the Journey",
    description:
      "Preparing for Hajj is no ordinary task. It's not just about packing the right clothes or checking off a list of documents.",
    content: "Preparing for Hajj is no ordinary task. It's not just about packing the right clothes or checking off a list of documents. It's a spiritual transformation that begins the moment you decide to undertake this sacred journey. In this guide, we explore the essential spiritual and practical steps to ensure a meaningful Hajj. From understanding the rituals to preparing your heart for the presence of Allah, we cover everything you need to know for a soulful experience.",
    image: "/madinah1.jfif",
    date: "Feb 20, 2026"
  },
  {
    id: 2,
    title: "Understanding the Heart of Hajj and Its Timing",
    description:
      "Hajj is one of the Five Pillars of Islam, an obligation for every able-bodied Muslim who has the financial means.",
    content: "Hajj is one of the Five Pillars of Islam, an obligation for every able-bodied Muslim who has the financial means. It takes place during the month of Dhu al-Hijjah, with key rituals performed between the 8th and 12th days. Understanding the significance of each step—from Tawaf to standing at Arafat—is crucial for every pilgrim. This article delves into the historical and spiritual roots of Hajj, providing a comprehensive timeline for first-time visitors.",
    image: "/tt1.jfif",
    date: "Feb 18, 2026"
  },
  {
    id: 3,
    title: "Saudi Arabia Travel Tips for Americans in 2025",
    description:
      "A perfect blend of age-old traditions and futuristic dreams awaits every soul that lands in the Kingdom.",
    content: "A perfect blend of age-old traditions and futuristic dreams awaits every soul that lands in the Kingdom. For American travelers, visiting Saudi Arabia in 2025 offers a unique opportunity to witness the rapid transformation of the country. From the bustling streets of Riyadh to the serene landscapes of AlUla, there is something for everyone. We provide essential tips on visas, local customs, and must-visit destinations to make your trip unforgettable.",
    image: "/tt2.jfif",
    date: "Feb 15, 2026"
  },
  {
    id: 4,
    title: "Best Saudi Arabia Travel Tips for First-Time Visitors",
    description:
      "A perfect blend of age-old traditions and futuristic dreams awaits every soul that lands in the Kingdom.",
    content: "Traveling to Saudi Arabia for the first time can be an overwhelming experience. The Kingdom's rich heritage and modern developments create a fascinating contrast. In this article, we share practical advice for first-time visitors, including what to wear, how to navigate public transport, and the best ways to experience local hospitality. Whether you're coming for Umrah or tourism, these tips will help you feel at home.",
    image: "/makka1.jfif",
    date: "Feb 12, 2026"
  },
  {
    id: 5,
    title: "The Spirit of Ramadan in the Two Holy Cities",
    description: "Experiencing the blessings of Ramadan in Makkah and Madinah is a lifelong dream for many.",
    content: "Experiencing the blessings of Ramadan in Makkah and Madinah is a lifelong dream for many. The atmosphere of devotion, the communal Iftars at the Haram, and the serenity of Tahajjud prayers create an unparalleled spiritual environment. This article shares insights into planning an Umrah trip during Ramadan, highlighting the unique traditions and spiritual benefits of fasting in the Holy Cities.",
    image: "/madinah1.jfif",
    date: "Feb 10, 2026"
  },
  {
    id: 6,
    title: "Exploring the Ziyarat Sites of Madinah",
    description: "Madinah is more than just Masjid Nabawi; it's a city filled with historical milestones of Islam.",
    content: "Madinah is more than just Masjid Nabawi; it's a city filled with historical milestones of Islam. From the site of the Battle of Uhud to the first mosque built at Quba, every corner of Madinah tells a story. Join us as we explore the essential Ziyarat sites that every pilgrim should visit to connect more deeply with the life of Prophet Muhammad (PBUH) and the history of the early Muslim community.",
    image: "/tt1.jfif",
    date: "Feb 05, 2026"
  }
];

export default function Newsfeed({ limit }) {
  const displayItems = limit ? newsItems.slice(0, limit) : newsItems;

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
          {displayItems.map((item) => (
            <Link
              href={`/newsfeed/${item.id}`}
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 block group"
            >
              {/* Image */}
              <div className="h-[220px] overflow-hidden rounded-t-2xl relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-[#0E3C2F]">
                  {item.date}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-snug group-hover:text-[#0E3C2F] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {item.description}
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
