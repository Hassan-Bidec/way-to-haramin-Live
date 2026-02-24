"use client";
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Clock } from 'lucide-react';

import { useTranslation } from 'react-i18next';

import i18n from '@/lib/i18n';
import { Button } from '../dashboard/ui/button';

export default function ComingSoon() {
    const router = useRouter();
    const { t } = useTranslation();
    const isArabic = i18n.language?.startsWith("ar");

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4" dir={isArabic ? "rtl" : "ltr"}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-8 max-w-lg w-full bg-white p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden text-[#0E3C2F]"
            >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C7A76C]/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#0E3C2F]/5 rounded-full -ml-12 -mb-12"></div>

                <div className="relative">
                    <div className="w-20 h-20 bg-[#F2EDE3] rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Clock className="w-10 h-10 text-[#C7A76C] animate-pulse" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black italic mb-4">
                        {t("Coming Soon")}
                    </h1>

                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        {t("We are currently working hard to bring you the full details for this service partner. Please check back later!")}
                    </p>

                    <div className="space-y-4">
                        <Button
                            onClick={() => router.back()}
                            className="w-full h-14 bg-[#0E3C2F] text-white hover:bg-[#124f3d] rounded-xl text-lg font-semibold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
                        >
                            <ArrowLeft className={`w-5 h-5 ${isArabic ? 'rotate-180' : ''}`} />
                            {t("Back to Previous Page")}
                        </Button>

                        <p className="text-sm text-gray-400">
                            {t("Need urgent help? Contact our")} <span className="text-[#C7A76C] cursor-pointer hover:underline" onClick={() => router.push('/support')}>{t("Support Team")}</span>
                        </p>
                    </div>
                </div>

                {/* Sparkles Decoration */}
                <Sparkles className="absolute top-8 left-8 w-6 h-6 text-[#C7A76C]/30" />
                <Sparkles className="absolute bottom-12 right-12 w-4 h-4 text-[#0E3C2F]/20" />
            </motion.div>
        </div>
    );
}
