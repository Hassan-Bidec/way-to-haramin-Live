"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        subject: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // UI only — no backend
        alert("Message sent! We will get back to you soon.");
        setForm({ name: "", subject: "", description: "" });
    };

    return (
        <>
            <Navbar />

            {/* Hero Banner */}
            <div className="w-full bg-[#0D3C34] py-16 px-6 text-center">
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                    Contact Us
                </h1>
                <p className="mt-3 text-gray-300 text-sm md:text-base max-w-xl mx-auto">
                    Have a question or need assistance? We&apos;re here to help. Fill out
                    the form below and our team will get back to you.
                </p>
            </div>

            {/* Contact Form Section */}
            <section className="bg-gray-50 min-h-screen py-16 px-6 md:px-12">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <h2 className="text-2xl font-semibold text-[#0D3C34] mb-2">
                        Send us a message
                    </h2>
                    <p className="text-gray-500 text-sm mb-8">
                        We typically respond within 24 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your full name"
                                required
                                className="w-full h-11 px-4 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D3C34] focus:border-transparent transition"
                            />
                        </div>

                        {/* Subject */}
                        <div>
                            <label
                                htmlFor="subject"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Subject
                            </label>
                            <input
                                id="subject"
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="What is this about?"
                                required
                                className="w-full h-11 px-4 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D3C34] focus:border-transparent transition"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="description"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Please describe your inquiry in detail..."
                                required
                                rows={5}
                                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D3C34] focus:border-transparent transition resize-none"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="mt-2 w-full bg-[#0D3C34] text-white text-sm font-semibold py-3 rounded-lg hover:bg-[#0a2e27] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </>
    );
}
