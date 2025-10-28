import React, {useState} from 'react';
import {useTranslation} from "react-i18next";

const AchievementItem = ({ title, icon, iconColor }) => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language)

    return (
        <div className="flex items-center justify-start rounded-xl bg-gray-50 p-4 gap-4" >

            <div className="rounded-lg bg-white p-2 shadow-sm">

                {React.cloneElement(icon, {
                    className: `text-xl ${iconColor}`,
                })}
            </div>

            <span className="font-semibold text-gray-800">{title}</span>
        </div>
    );
};

export default AchievementItem;
