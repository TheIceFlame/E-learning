import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { IoBarChartOutline, IoStatsChartOutline } from 'react-icons/io5';
import PlaceholderCard from "@/components/my-instructor-space/PlaceholderCard.tsx";

const AnalyticsPlaceholders: React.FC = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const cards = [
        {
            key: 'registrations',
            title: t('analyticsPlaceholders.registrationTrends'),
            icon: IoStatsChartOutline,
            description: t('analyticsPlaceholders.registrationDescription'),
        },
        {
            key: 'revenue',
            title: t('analyticsPlaceholders.revenueOverview'),
            icon: IoBarChartOutline,
            description: t('analyticsPlaceholders.revenueDescription'),
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            {cards.reverse().map((card) => (
                <PlaceholderCard key={card.key} {...card} />
            ))}
        </div>
    );
};

export default AnalyticsPlaceholders;
