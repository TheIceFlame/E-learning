import Header from "@/components/includes/Header.tsx";

import Footer from "@/components/includes/Footer.tsx";
import {TitleSubtitle} from "@/components/ui/TitleSubtitleProps.tsx";
import {useTranslation} from "react-i18next";
import Tabs from "@/components/my-instructor-space/CourseTab.tsx";
import React, {useState} from "react";
import CoursePageAdmin from "@/components/admin/CoursesPageAdmin.tsx";
import LibraryPage from "@/components/admin/LibraryAdminPage.tsx";

const Admin = () => {
    const {t, i18n: {language}} = useTranslation();
    const [currentLanguage] = useState(language);
    const [activeTab, setActiveTab] = useState("courses");

    const tabs = [
        {key: "courses", label: t("dash.courses")},
        {key: "libraries", label: t("dash.libraries")},
        {key: "oldlibraries", label: t("dash.oldlibraries")},
        {key: "categories", label: t("dash.categories")},
    ];


    const renderContent = () => {
        switch (activeTab) {
            case "courses":
                return (
                    <CoursePageAdmin/>
                );

            case "libraries":
                return (
                    <LibraryPage/>
                );

            case "oldlibraries":
                return (
                    <CoursePageAdmin/>
                );

            case "categories":
                return (
                    <CoursePageAdmin/>
                );

            default:
                return null;
        }
    };


    return (
        <div className="min-h-screen" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
            <Header/>
            <main>
                <div className="px-4 p-6 space-y-6">
                    <TitleSubtitle
                        title={t("admin.StudioReception")}
                        subtitle={t("admin.StudioReceptionDescription")}
                        className="mb-4"
                    />
                    <div className="w-full md:w-1/2">
                        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}/>
                    </div>
                    {renderContent()}

                </div>
            </main>
            <Footer/>
        </div>
    );
};

export default Admin;
