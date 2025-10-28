import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import {FiCalendar} from 'react-icons/fi';

const RightSidebar = () => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language)

    const tasks = [
        {
            id: 1,
            title: t("rightSidebar.tasks.task1.title"),
            type: t("rightSidebar.tasks.task1.type"),
            date: t("rightSidebar.tasks.task1.date"),
            isUrgent: true,
        },
        {
            id: 2,
            title: t("rightSidebar.tasks.task2.title"),
            type: t("rightSidebar.tasks.task2.type"),
            date: t("rightSidebar.tasks.task2.date"),
            isUrgent: false,
        },
        {
            id: 3,
            title: t("rightSidebar.tasks.task3.title"),
            type: t("rightSidebar.tasks.task3.type"),
            date: t("rightSidebar.tasks.task3.date"),
            isUrgent: false,
        },
    ];


    const TaskItem = ({title, type, date, isUrgent}) => (

        <div
            className="flex items-center justify-between rounded-xl bg-gray-50 p-4 hover:bg-gray-100 transition-colors ">

            <div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500">{type}</p>
            </div>

            <div className={`flex-shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium ${isUrgent ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                {date}
            </div>
        </div>
    );

    return (
        <div className="w-full rounded-2xl bg-white p-5 special-border  shadow-sm"  dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="mb-5 flex items-center">
                <FiCalendar className="text-xl text-red-500"/>
                <h2 className="ml-2 text-lg font-bold text-gray-900">{t("rightSidebar.title")}</h2>
            </div>
            <div className="space-y-3">
                {tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        title={task.title}
                        type={task.type}
                        date={task.date}
                        isUrgent={task.isUrgent}
                    />
                ))}
            </div>
        </div>
    );
};

export default RightSidebar;
