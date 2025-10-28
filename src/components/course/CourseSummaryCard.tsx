import React from 'react';
import {CheckCircleIcon, Info, Printer} from "lucide-react";
import {FcDocument} from "react-icons/fc";
import {useTranslation} from "react-i18next";


const CourseSummaryCard = ({courseProgress = 8, minimumRequired = 80}) => {
    const isReadyToPublish = courseProgress >= minimumRequired;
    const { t } = useTranslation();
    const content = {
        readyToPublish: t("ready_to_publish"),
        completionMessage: t("completion_message", { courseProgress }),
        summaryTitle: t("summary_title"),
        undefined: t("undefined"),
        price: t("price"),
        skills: t("skills"),
        units: t("units"),
        completeForPublish: t("complete_for_publish", { minimumRequired }),
        saveAsDraft: t("save_as_draft"),
        courseDetails: [
            { label: t("label_title"), value: t("undefined") },
            { label: t("label_category"), value: t("undefined") },
            { label: t("label_level"), value: t("undefined") },
            { label: t("label_price"), value: t("price") },
            { label: t("label_skills"), value: t("skills") },
            { label: t("label_units"), value: t("units") }
        ]
    };

    return (

        <div className="flex justify-center items-center p-4 ">


            <div className="max-w-2xl w-full  p-8 rounded-xl ">


                <div className="text-center mb-6">
                    <CheckCircleIcon className="w-20 h-20 text-primary mx-auto"/>
                    <h2 className="text-2xl font-bold text-gray-800 mt-4">{content.readyToPublish}</h2>
                    <p className="text-gray-500 mt-2">{content.completionMessage}</p>
                </div>


                <div className="p-6 colorful-bg rounded-lg   mb-6 shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4  pb-2">{content.summaryTitle}</h3>

                    {content.courseDetails.map((item, index) => (
                        <div key={index} className="flex justify-between py-2  border-gray-100 last:border-b-0">
                            <span className="text-gray-600 font-medium">{item.label}:</span>
                            <span className="text-gray-800 font-bold">{item.value}</span>
                        </div>
                    ))}
                </div>


                {!isReadyToPublish && (
                    <div className="flex items-center text-orange-500 text-sm font-medium mb-6 gap-4 text-amber-700">
                        <Info className="w-5 h-5 ml-2 "/>
                        <span>{content.completeForPublish}</span>
                    </div>
                )}


                <div className="text-center w-full justify-center flex items-center">
                    <button
                        className=" gap-4  justify-center flex items-center  px-6 py-3 border border-indigo-300 rounded-lg text-indigo-700 font-semibold bg-indigo-50 hover:bg-indigo-100 transition duration-150 shadow-sm"
                    >
                        <Printer className="w-5 h-5 ml-2"/>
                        {content.saveAsDraft}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default CourseSummaryCard;