import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import CourseTab from "@/components/my-instructor-space/CourseTab.tsx";
import CourseItem from "@/components/my-instructor-space/CourseItem.tsx";

import AnalyticsPlaceholders from "@/components/my-instructor-space/AnalyticsPlaceholders.tsx";
import RecentActivityFeed from "@/components/my-instructor-space/RecentActivity.tsx";
import CourseSectionBenefits from "@/components/my-instructor-space/CourseSectionBenifits.tsx";
import Banner from "@/components/course/course-banner.tsx";
import Tabs from "@/components/my-instructor-space/CourseTab.tsx";
import CourseForm from "@/components/course/CourseForm.tsx";
import Footer from "@/components/includes/Footer.tsx";
import CourseProgramManager from "@/components/course/CourseProgramManager.tsx";
import PriceManager from "@/components/course/PriceManager.tsx";
import CourseSummaryCard from "@/components/course/CourseSummaryCard.tsx";

const NewCourse = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);
    const [activeTab, setActiveTab] = useState("details");


    const tabs = [
        {key: "details", label: "tabs.details"},
        {key: "program", label: "tabs.program"},
        {key: "price", label: "tabs.price"},
        {key: "publish", label: "tabs.publish"},
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "details":
                return (
                    <div className="space-y-4">
                        <CourseForm/>
                    </div>
                );

            case "program":
                return (
                    <div className=" py-4 px-4 ">
                        <CourseProgramManager/>
                    </div>
                );

            case "price":
                return (
                    <div className=" py-6 ">
                        <PriceManager/>
                    </div>
                );

            case "publish":
                return (
                    <div className=" py-6 ">
                        <CourseSummaryCard/>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div
            className="rounded-xl"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            <Banner
                title={t("banner.title")}
                subtitle={t("banner.subtitle")}
                backgroundColor="thirdly-op-100"
                isRTL={currentLanguage === "ar"}
            />
            <div className="px-4 p-6 space-y-6" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
                <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}/>
                {renderContent()}
            </div>

            <Footer/>

        </div>
    );
};

export default NewCourse;





