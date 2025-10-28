import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import CourseTab from "@/components/my-instructor-space/CourseTab.tsx";
import EarningsStats from "@/components/my-instructor-space/EarningsStats.tsx";
import EarningsByCourseList from "@/components/my-instructor-space/EarningByCourseList.tsx";

const CourseSectionBenefits = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div className="flex flex-col space-y-6">
            <EarningsStats />
            <EarningsByCourseList />
        </div>
    );
};

export default CourseSectionBenefits;
