import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import {IoAddOutline} from 'react-icons/io5';
import {Link} from "react-router-dom";

const HeaderInstructorSpace = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div
            className="flex justify-between items-start mb-8 flex-wrap gap-2"
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        >

            <div className="flex flex-col">
                <h1 className="text-3xl font-bold text-gray-800">
                    {t("instructorSpace.title")}
                </h1>
                <p className="text-gray-500 mt-2">
                    {t("instructorSpace.subtitle")}
                </p>
            </div>

            <div className={`flex gap-4  ${currentLanguage === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Link to={'/my-space-instructor/new-library'}>
                    <button
                        className="flex gap-2 items-center bg-white text-teal-600 border border-teal-600 py-2 px-4 rounded-lg hover:bg-teal-50 transition"
                    >
                        <IoAddOutline className="w-5 h-5"/>
                        <span>{t("instructorSpace.libraryBtn")}</span>
                    </button>
                </Link>

                <Link to={'/my-space-instructor/new-course'}>
                    <button
                        className="flex gap-2 items-center bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition"
                    >
                        <IoAddOutline className="w-5 h-5"/>
                        <span>{t("instructorSpace.createBtn")}</span>
                    </button>
                </Link>

            </div>
        </div>
    );
};

export default HeaderInstructorSpace;
