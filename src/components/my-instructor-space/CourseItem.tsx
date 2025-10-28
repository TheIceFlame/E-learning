import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { IoBarChartOutline, IoStar } from "react-icons/io5";
import { SlEye, SlPencil } from "react-icons/sl";

interface CourseItemProps {
    title: string;
    status: string;
    price: string;
    rating: string;
    reviews: string;
    imageSrc: string;
    progress?: number | null;
    subtitle?: string;
}

const CourseItem: React.FC<CourseItemProps> = ({
                                                   title,
                                                   status,
                                                   price,
                                                   rating,
                                                   reviews,
                                                   imageSrc,
                                                   progress,
                                                   subtitle
                                               }) => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const showProgress = progress !== null && progress !== undefined;
    const progressPercentage = progress ? `${progress}%` : '0%';

    return (
        <div
            className="flex p-5 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-shadow"
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        >

            <img
                className="w-24 h-24 object-cover rounded-lg ml-4 self-start"
                src={imageSrc}
                alt={title}
            />


            <div className="flex-grow flex flex-col justify-start px-3 gap-2">

                <div className="flex flex-row flex-wrap items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>

                    <div className="flex flex-col items-start justify-between mr-4">
                        <div className="flex text-gray-500 text-sm mt-auto gap-4">
                            <button className="flex items-center hover:text-blue-600 transition w-max gap-2 br-light px-3 py-2 rounded-xl">
                                <SlEye className="w-4 h-4 ml-1" />
                                <span className="text-xs">{t('courseItem.overview')}</span>
                            </button>
                            <button className="flex items-center hover:text-blue-600 transition w-max gap-2 br-light px-3 py-2 rounded-xl">
                                <SlPencil className="w-4 h-4 ml-1" />
                                <span className="text-xs">{t('courseItem.edit')}</span>
                            </button>
                            <button className="flex items-center hover:text-blue-600 transition w-max gap-2 br-light px-3 py-2 rounded-xl">
                                <IoBarChartOutline className="w-4 h-4 ml-1" />
                                <span className="text-xs">{t('courseItem.analytics')}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-start text-sm text-gray-600 mb-2 space-x-4 space-x-reverse gap-4">
                    <span className="font-bold text-gray-700">{price}</span>
                    <span className="flex items-center">{reviews} {t('courseItem.students')}</span>
                    <span className="flex items-center">
            <IoStar className="w-4 h-4 text-yellow-400 ml-1" />
                        {rating}
          </span>
                </div>


                <p className="text-sm text-gray-500 mb-3">
                    {subtitle || t('courseItem.updatedRecently')}
                    <span className="mr-2 px-2 py-0.5 text-xs rounded-full text-green-700 bg-green-100 font-medium">
            {status}
          </span>
                </p>


                {showProgress && (
                    <>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2 mb-1">
                            <div
                                className="bg-gray-800 h-1.5 rounded-full"
                                style={{ width: progressPercentage }}
                            ></div>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                            <span>{progressPercentage}</span>
                            <span>{t('courseItem.progress')}</span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CourseItem;
