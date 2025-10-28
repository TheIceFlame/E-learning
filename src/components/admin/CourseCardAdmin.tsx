import * as React from "react";
import { useTranslation } from "react-i18next";
import { BookOpen, Users, Calendar } from "lucide-react";

interface Course {
    title: string;
    code: string;
    status: string;
    students: number;
    since: string;
}

const CourseCardAdmin: React.FC<{ course: Course }> = ({ course }) => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';
    const flexDir = isRTL ? 'flex-row-reverse' : 'flex-row';
    const textAlign = isRTL ? 'text-right' : 'text-left';

    const StatusBadge = ({ status }: { status: string }) => {
        const statusKey = status.toLowerCase();
        const isPublished = ["منشور", "published", "نشط"].includes(statusKey);

        const colors = isPublished
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700";

        const translatedStatus = t(`status.${statusKey}`, { defaultValue: status });

        return (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors}`}>
                {translatedStatus}
            </span>
        );
    };

    return (
        <div
            className="border border-gray-200 rounded-2xl p-4 shadow-sm w-full sm:w-80 flex flex-col gap-3"
            dir={isRTL ? 'rtl' : 'ltr'}
        >
            {/* Header */}
            <div className={`flex items-center justify-between ${flexDir}`}>
                <div className={`flex items-center gap-2 ${flexDir}`}>
                    <div className="p-2 bg-gray-100 rounded-xl">
                        <BookOpen className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className={textAlign}>
                        <h3 className="font-semibold text-gray-900">{course.title}</h3>
                        <p className="text-sm text-gray-500">{course.code}</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <StatusBadge status={course.status} />
            </div>

            {/* Stats */}
            <div className={`flex justify-between text-sm text-gray-500 mt-2`}>
                <div className={`flex items-center gap-1 ${flexDir}`}>
                    <Users className="w-4 h-4" />
                    <span>
                        {course.students} {t('students_label', { count: course.students })}
                    </span>
                </div>

                <div className={`flex items-center gap-1 ${flexDir}`}>
                    <Calendar className="w-4 h-4" />
                    <span>{course.since}</span>
                </div>
            </div>

            {/* Actions */}
            <div className={`flex gap-2 mt-3 ${flexDir}`}>
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-xl transition">
                    {t('edit_content_button')}
                </button>

                <button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-xl transition">
                    {t('view_course_button')}
                </button>
            </div>
        </div>
    );
};

export default CourseCardAdmin;
