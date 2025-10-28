import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import CourseTab from "@/components/my-instructor-space/CourseTab.tsx";
import CourseItem from "@/components/my-instructor-space/CourseItem.tsx";

import AnalyticsPlaceholders from "@/components/my-instructor-space/AnalyticsPlaceholders.tsx";
import RecentActivityFeed from "@/components/my-instructor-space/RecentActivity.tsx";
import CourseSectionBenefits from "@/components/my-instructor-space/CourseSectionBenifits.tsx";
import Tabs from "@/components/my-instructor-space/CourseTab.tsx";

const CourseSection = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);
    const [activeTab, setActiveTab] = useState("courses");

    const tabs = [
        { key: "courses", label: t("instructorTabs.courses") },
        { key: "analytics", label: t("instructorTabs.analytics") },
        { key: "students", label: t("instructorTabs.students") },
        { key: "earnings", label: t("instructorTabs.earnings") },
    ];

    const courses = [
        {
            title: t("courses.course1.title"),
            status: t("courses.course1.status"),
            price: "48,680",
            rating: "4.8",
            reviews: "342",
            imageSrc:
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            progress: null,
            subtitle: t("courses.course1.subtitle"),
        },
        {
            title: t("courses.course2.title"),
            status: t("courses.course2.status"),
            price: "48,680",
            rating: "4.8",
            reviews: "342",
            imageSrc:
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            progress: 75,
            subtitle: t("courses.course2.subtitle"),
        },
        {
            title: t("courses.course3.title"),
            status: t("courses.course3.status"),
            price: "48,680",
            rating: "4.8",
            reviews: "342",
            imageSrc:
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            progress: 75,
            subtitle: t("courses.course3.subtitle"),
        },
    ];

    // Tab content logic
    const renderContent = () => {
        switch (activeTab) {
            case "courses":
                return (
                    <div className="space-y-4" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
                        <div className="flex items-center justify-end text-sm font-semibold text-gray-700 mb-3 gap-2">
                            {t("instructorSpace.continueLearning")}
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M4.16602 4.16716C4.16593 3.8739 4.24322 3.58582 4.39009 3.33199C4.53695 3.07816 4.74819 2.86757 5.00247 2.72149C5.25676 2.57541 5.54509 2.49901 5.83834 2.50001C6.13159 2.50101 6.4194 2.57936 6.67268 2.72716L16.6702 8.55883C16.9225 8.70523 17.1319 8.91528 17.2776 9.168C17.4233 9.42071 17.5001 9.70724 17.5004 9.99894C17.5006 10.2906 17.4243 10.5773 17.2791 10.8303C17.1338 11.0832 16.9247 11.2937 16.6727 11.4405L6.67268 17.2738C6.4194 17.4216 6.13159 17.5 5.83834 17.501C5.54509 17.502 5.25676 17.4256 5.00247 17.2795C4.74819 17.1334 4.53695 16.9228 4.39009 16.669C4.24322 16.4152 4.16593 16.1271 4.16602 15.8338V4.16716Z"
                                    stroke="#1E2244" stroke-width="1.66667" stroke-linecap="round"
                                    stroke-linejoin="round"/>
                            </svg>
                        </div>
                        {courses.map((course, index) => (
                            <CourseItem key={index} {...course} />
                        ))}
                    </div>
                );

            case "analytics":
                return (
                    <div className=" py-4 px-4 border-2">
                        <AnalyticsPlaceholders/>
                    </div>
                );

            case "students":
                return (
                    <div className=" py-6 text-gray-500">
                        <RecentActivityFeed/>
                    </div>
                );

            case "earnings":
                return (
                    <div className=" py-6 text-gray-500">
                        <CourseSectionBenefits/>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div
            className="bg-white p-6 rounded-xl shadow-lg"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            <Tabs  tabs={tabs}  activeTab={activeTab} onTabChange={setActiveTab}/>
            {renderContent()}
        </div>
    );
};

export default CourseSection;
