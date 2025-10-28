import React, {useState} from 'react';
import {useTranslation} from "react-i18next";

import {GoArrowUp} from "react-icons/go";
import {StatCardProps} from "@/components/interfaces/data.tsx";

const StatCard: React.FC<StatCardProps> = ({
                                               title,
                                               value,
                                               change,
                                               icon: Icon,
                                               iconColor,
                                               unit,
                                               subtext
                                           }) => {
    const isPositiveChange = change.includes('+');
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);


    return (
        <div
            className="p-4 rounded-xl shadow-sm bg-white border-gray-200 flex flex-col justify-between border-2">


            <div className="flex justify-between items-start mb-4">
                {Icon && <Icon className={`w-6 h-6 ${iconColor}`}/>}
                <div className="text-base font-medium text-gray-700">{title}</div>
            </div>


            <div className="flex items-end justify-end mb-1">

                <span className="text-2xl font-bold text-gray-900 ml-1">{t(unit)}</span>
                <div className="text-3xl font-bold text-gray-900">
                    {value}
                </div>
            </div>


            <div className="flex items-center justify-end text-xs text-gray-500">


                <span
                    className={`flex items-center font-semibold ${isPositiveChange ? 'text-green-600' : 'text-red-500'} ml-3`}>

                    <GoArrowUp className={`w-3 h-3 ml-1 ${!isPositiveChange ? 'transform rotate-180' : ''}`}/>
                    {change}
        </span>


                <span className="text-xs text-gray-500">
{subtext || t("instructorStats.common.lastMonth")}
        </span>
            </div>
        </div>
    );
};

export default StatCard;
