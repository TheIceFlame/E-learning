import React, { useState } from 'react';
import { useTranslation } from "react-i18next";

const PlaceholderCard = ({ title, icon: Icon, description }) => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div className="p-6 rounded-xl shadow-sm bg-white border border-gray-200 flex flex-col items-center justify-center h-64  text-center relative">
            <h2 className={currentLanguage === 'ar'?"text-xl font-semibold text-gray-800 mb-6 absolute top-4 right-4":"text-xl font-semibold text-gray-800 mb-6 absolute top-4 left-4"}>{title}</h2>
            <Icon className="w-10 h-10 text-gray-400 mb-4" />
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    );
};

export default PlaceholderCard;
