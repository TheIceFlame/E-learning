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
import LibraryForm from "@/components/course/LibraryForm.tsx";

const NewLibrary = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);
    return (
        <div
            className="rounded-xl"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            <Banner
                title={t("banner.title2")}
                subtitle={t("banner.subtitle")}
                backgroundColor="thirdly-op-100"
                isRTL={currentLanguage === "ar"}
            />
            <div className="px-4 p-6 space-y-6" >
                <LibraryForm/>
            </div>

            <Footer/>

        </div>
    );
};

export default NewLibrary;





