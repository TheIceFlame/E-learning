import React, { useState } from 'react';
import { useTranslation } from "react-i18next";

const CourseCard = ({ title, instructor, deadline, progressText, progressPercent, nextLesson }) => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div className="rounded-xl border border-gray-200 p-4 space-y-4" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="font-semibold text-gray-900">{title}</h3>
                    <p className="text-sm text-gray-500">
                        {t("courseCard.supervisedBy")}: {instructor}
                    </p>
                </div>

                <div className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {deadline}
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium text-gray-700">{t("courseCard.progress")}</span>
                    <span className="text-gray-500">{progressText}</span>
                </div>

                <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                    <div
                        className="h-2 rounded-full bg-gray-800"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className={`${currentLanguage === 'ar' ? 'text-right' : 'text-left'}`}>
                    <p className="text-sm text-gray-500">
                        {t("courseCard.nextLesson")}: {nextLesson}
                    </p>
                </div>

                <button className="rounded-lg bg-teal-600 px-5 py-2 text-sm font-medium text-white hover:bg-teal-700 transition-colors">
                    {t("courseCard.continue")}
                </button>
            </div>
        </div>
    );
};

export default CourseCard;
