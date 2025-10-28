import CourseCardPropos from "@/components/profile/CourseCardProps.tsx";
import { useTranslation } from "react-i18next";
import img from "@/assets/images/ux-course.jpg";

const CourseCardList = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const courses = [
        {
            title: t("courses.uxResearch.title"),
            author: "Sarah Ben Khaled",
            students: 156,
            daysAgo: 2,
            image: img,
        },
        {
            title: t("courses.uxResearch.title"),
            author: "Sarah Ben Khaled",
            students: 0,
            daysAgo: 2,
            image: img,
        },
    ];

    return (
        <div
            className="mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            {courses.map((course, index) => (
                <CourseCardPropos key={index} {...course} />
            ))}
        </div>
    );
};

export default CourseCardList;
