import React, {useState} from 'react';
import {useTranslation} from "react-i18next";

const EarningsByCourseList: React.FC = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);

    const courseEarnings = [
        {
            titleKey: 'courses.uxResearch.title',
            students: 523,
            imageSrc: 'https://www.datocms-assets.com/38511/1657019027-ux-research-guide_chap-1.png?auto=format',
            earnings: 50400,
            rating: 4.9,
        },
        {
            titleKey: 'courses.fullStackJS.title',
            students: 342,
            imageSrc: 'https://www.datocms-assets.com/38511/1657019027-ux-research-guide_chap-1.png?auto=format',
            earnings: 28700,
            rating: 4.8,
        },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
             dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">
                {t('earnings.byCourse')}
            </h2>

            <div className="space-y-4">
                {courseEarnings.map((course, index) => (
                    <div key={index} className="flex justify-between items-center py-3">
                        <div className="flex items-center space-x-3 space-x-reverse gap-4">
                            <img
                                className="w-12 h-12 object-cover rounded-md"
                                src={course.imageSrc}
                                alt={t(course.titleKey)}
                            />
                            <div className="flex flex-col">
                                <span className="text-base font-semibold text-gray-800">{t(course.titleKey)}</span>
                                <span className="text-sm text-gray-500">
                  {course.students} {t('earnings.students')}
                </span>
                            </div>
                        </div>
                        <div className="flex flex-col ">
                            <span className="text-lg font-bold text-green-600">
                                {course.earnings.toLocaleString()} {t('TND')}
                            </span>
                            <span className="text-sm text-gray-500">
                                {t('earnings.rating')}: {course.rating}
                            </span>
                        </div>


                    </div>
                ))}
            </div>
        </div>
    );
};

export default EarningsByCourseList;
