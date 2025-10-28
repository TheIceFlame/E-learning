import React, {useState} from 'react';
import {useTranslation} from "react-i18next";

const ActivityItem = ({user, action, time, icon: Icon, iconBgColor, iconColor}) => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div className="flex justify-between items-center py-4 px-4  border-b border-gray-100 last:border-b-0"
             dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>

            <div className="flex items-center space-x-3 space-x-reverse gap-4">

                <div className={`p-2 rounded-full ${iconBgColor}`}>
                    <Icon className={`w-5 h-5 ${iconColor}`}/>
                </div>


                <div className="flex flex-col">
                    <span className="text-base font-semibold text-gray-800">{user}</span>
                    <span className="text-sm text-gray-600">{action}</span>
                </div>
            </div>

            <div className="text-sm text-gray-500">{time}</div>

        </div>
    );
};

export default ActivityItem;
