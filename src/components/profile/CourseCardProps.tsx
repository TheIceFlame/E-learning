import { Users, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CourseCardProps {
    title: string;
    author: string;
    students: number;
    daysAgo: number;
    image?: string;
}

const CourseCardPropos = ({ title, author, students, daysAgo, image }: CourseCardProps) => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    return (
        <div
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all"
        >
            <div className="relative w-full h-56 bg-gray-100">
                {image ? (
                    <img src={image} alt={title} className="object-cover w-full h-full" />
                ) : (
                    <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-300 text-sm">
                        {t("courses.noImage")}
                    </div>
                )}
                <span className="absolute top-3 left-3 bg-emerald-100 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full">
                    {t("courses.categoryForum")}
                </span>
            </div>

            <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {title}
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                    {t("courses.byAuthor", { author })}
                </p>

                <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>
                            {students > 0
                                ? t("courses.students", { count: students })
                                : t("courses.noStudents")}
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{t("courses.daysAgo", { count: daysAgo })}</span>
                    </div>
                </div>

                <button className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-2 text-sm transition">
                    {t("courses.followCourse")}
                </button>
            </div>
        </div>
    );
};

export default CourseCardPropos;
