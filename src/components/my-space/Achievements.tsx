import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { FiAward, FiTarget, FiStar, FiBookOpen } from 'react-icons/fi';
import AchievementItem from "@/components/my-space/AchievementItem.tsx";

const Achievements = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const achievements = [
        {
            id: 1,
            title: t("achievements.firstCourse"),
            icon: <FiAward />,
            color: 'text-amber-500',
        },
        {
            id: 2,
            title: t("achievements.eightDayStreak"),
            icon: <FiTarget />,
            color: 'text-primary',
        },
        {
            id: 3,
            title: t("achievements.topParticipant"),
            icon: <FiStar />,
            color: 'text-purple',
        },
        {
            id: 4,
            title: t("achievements.communityHelper"),
            icon: <FiBookOpen />,
            color: 'text-blue-500',
        },
    ];

    return (
        <div
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
            className="w-full special-border rounded-2xl border border-gray-200 bg-white p-6"
        >
            <div className={`flex items-center mb-4 ${currentLanguage === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <h2 className={`${currentLanguage === 'ar' ? 'ml-2' : 'mr-2'} text-lg font-bold text-gray-900`}>
                    {t("achievements.recentAchievements")}
                </h2>
                <FiAward className="text-orange-500" />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {achievements.map((item) => (
                    <AchievementItem
                        key={item.id}
                        title={item.title}
                        icon={item.icon}
                        iconColor={item.color}
                    />
                ))}
            </div>
        </div>
    );
};

export default Achievements;
