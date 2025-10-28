import React, { useState } from 'react';
import { useTranslation } from "react-i18next";


interface Tab {
    key: string;
    label: string;
}

interface CourseTabProps {
    tabs: Tab[]; // tabs are passed as a prop
    activeTab: string;
    onTabChange: (tabKey: string) => void;
}

const Tabs: React.FC<CourseTabProps> = ({ tabs, activeTab, onTabChange }) => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div className="py-3" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
            <div className="bg-gray-200 rounded-xl flex flex-row justify-between items-center py-2 px-3">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => onTabChange(tab.key)}
                        className={`py-2 px-3 text-sm font-medium transition-colors relative text-center w-full rounded-xl ${
                            activeTab === tab.key
                                ? "bg-white shadow text-gray-900"
                                : "text-gray-600 hover:text-gray-900"
                        }`}
                    >
                        {t(tab.label)}
                    </button>
                ))}
            </div>
        </div>
    );
};


export default Tabs;
