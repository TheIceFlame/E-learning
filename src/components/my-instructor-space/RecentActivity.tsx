import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { IoPersonOutline, IoStar, IoCheckmarkCircleOutline } from 'react-icons/io5';
import ActivityItem from "@/components/my-instructor-space/activeitem.tsx";


const RecentActivityFeed: React.FC = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const activityData = [
        {
            user: 'Ahmed Hassan',
            action: t('recentActivity.registered', { course: 'دورة أبحاث تجربة المستخدم المتقدمة' }),
            time: t('recentActivity.hoursAgo', { hours: 2 }),
            icon: IoPersonOutline,
            iconBgColor: 'bg-blue-100',
            iconColor: 'text-blue-600',
        },
        {
            user: 'Fatima Ali',
            action: t('recentActivity.ratedCourse', { course: 'جهود دورة أبحاث تجربة المستخدم', rating: 5 }),
            time: t('recentActivity.hoursAgo', { hours: 4 }),
            icon: IoStar,
            iconBgColor: 'bg-yellow-100',
            iconColor: 'text-yellow-500',
        },
        {
            user: 'Omar Mahmoud',
            action: t('recentActivity.completed', { course: 'دورة أبحاث تجربة المستخدم المتقدمة' }),
            time: t('recentActivity.hoursAgo', { hours: 6 }),
            icon: IoCheckmarkCircleOutline,
            iconBgColor: 'bg-green-100',
            iconColor: 'text-green-600',
        },
        {
            user: 'Sara Mohamed',
            action: t('recentActivity.registered', { course: 'دورة Full-Stack JavaScript' }),
            time: t('recentActivity.daysAgo', { days: 1 }),
            icon: IoPersonOutline,
            iconBgColor: 'bg-blue-100',
            iconColor: 'text-blue-600',
        },
    ];

    return (
        <div
            className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 mt-8"
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        >
            <div className="text-xl font-semibold text-gray-800 p-4 border-b border-gray-100 mb-2">
                {t('recentActivity.title')}
            </div>

            <div className="flex flex-col space-y-3">
                {activityData.map((activity, index) => (
                    <ActivityItem key={index} {...activity} />
                ))}
            </div>
        </div>
    );
};

export default RecentActivityFeed;
