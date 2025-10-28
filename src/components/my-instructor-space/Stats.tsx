import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import { IoBarChartOutline, IoBookOutline, IoStar } from 'react-icons/io5';
import StatCard from "@/components/my-instructor-space/StatCard.tsx";
import { LuFileBox } from "react-icons/lu";

const StatsInstructor = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);
    const stats = [
        {
            title: t("instructorStats.activeCourses.title"),
            value: '2',
            change: t("instructorStats.activeCourses.change"),
            icon: LuFileBox,
            iconColor: 'text-teal-600',
            subtext: null,
        },
        {
            title: t("instructorStats.averageRating.title"),
            value: '4.8',
            change: '+0.4%',
            icon: IoStar,
            iconColor: 'text-yellow-500',
            subtext: t("instructorStats.common.lastMonth"),
        },
        {
            title: t("instructorStats.totalIncome.title"),
            value: '52,980',
            change: '+8%',
            icon: IoBarChartOutline,
            iconColor: 'text-green-600',
            unit: 'TND',
            subtext: t("instructorStats.common.lastMonth"),
        },
        {
            title: t("instructorStats.totalStudents.title"),
            value: '1,021',
            change: '+12%',
            icon: IoBookOutline,
            iconColor: 'text-purple-600',
            subtext: t("instructorStats.common.lastMonth"),
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 dir-rtl">

            {stats.reverse().map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

export default StatsInstructor;
