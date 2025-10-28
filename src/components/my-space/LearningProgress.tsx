import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import CourseCard from "@/components/my-space/CourseCard.tsx";
import { BsFillPlayFill } from 'react-icons/bs';

const LearningProgress = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const coursesData = [
        {
            id: 1,
            title: t("learningProgress.courses.course1.title"),
            instructor: t("learningProgress.courses.course1.instructor"),
            deadline: t("learningProgress.courses.course1.deadline"),
            progressText: t("learningProgress.courses.course1.progressText"),
            progressPercent: 6.25,
            nextLesson: t("learningProgress.courses.course1.nextLesson"),
        },
        {
            id: 2,
            title: t("learningProgress.courses.course2.title"),
            instructor: t("learningProgress.courses.course2.instructor"),
            deadline: t("learningProgress.courses.course2.deadline"),
            progressText: t("learningProgress.courses.course2.progressText"),
            progressPercent: 90,
            nextLesson: t("learningProgress.courses.course2.nextLesson"),
        },
    ];

    return (
        <div
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
            className="w-full rounded-2xl border border-gray-200 bg-white p-6"
        >
            <div className="flex items-center mb-4">
                <h2 className="text-lg font-bold text-gray-900">
                    {t("learningProgress.title")}
                </h2>
                <BsFillPlayFill className="text-2xl text-gray-700" />
            </div>

            <div className="space-y-4">
                {coursesData.map((course) => (
                    <CourseCard
                        key={course.id}
                        title={course.title}
                        instructor={course.instructor}
                        deadline={course.deadline}
                        progressText={course.progressText}
                        progressPercent={course.progressPercent}
                        nextLesson={course.nextLesson}
                    />
                ))}
            </div>
        </div>
    );
};

export default LearningProgress;
