import React, { useState } from 'react';
import { FiTarget } from 'react-icons/fi';
import { useTranslation } from "react-i18next";

const StreakCard = ({ days = 7 }) => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language);

    return (
        <div
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
            className="w-full rounded-2xl bg-white p-6 shadow-sm special-border"
        >
            <div className="flex items-center justify-start">
                <FiTarget className="text-xl text-primary" />
                <h2 className="ml-2 text-base font-bold text-gray-800">
                    {t("streakCard.title")}
                </h2>
            </div>

            <div className="my-6 text-center">
                <div className="text-7xl font-bold text-primary">
                    {days}
                </div>
                <p className="mt-2 text-xl text-gray-500">
                    {t("streakCard.daysLabel")}
                </p>
            </div>

            <div className="text-center">
                <p className="text-sm text-gray-400">
                    <span>🔥</span>
                    <span className={currentLanguage === 'ar' ? "mr-1.5" : "ml-1.5"}>
                        {t("streakCard.encouragement")}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default StreakCard;
