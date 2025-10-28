import React from "react";
import {Input} from "@/components/ui/input.tsx";
import {Plus} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select.tsx";
import {useTranslation} from "react-i18next";

const CourseForm = () => {
    const {t, i18n} = useTranslation();
    const currentLanguage = i18n.language;

    return (
        <div
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6"
        >


            <div className="space-y-6">

                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.title")}</label>
                    <Input placeholder={t("courseForm.titlePlaceholder")}/>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.description")}</label>
                    <Input placeholder={t("courseForm.descriptionPlaceholder")}/>
                </div>


                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-2">{t("courseForm.category")}</label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder={t("courseForm.categoryPlaceholder")}/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="design">{t("courseForm.categories.design")}</SelectItem>
                                <SelectItem value="development">{t("courseForm.categories.development")}</SelectItem>
                                <SelectItem value="marketing">{t("courseForm.categories.marketing")}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-2">{t("courseForm.level")}</label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder={t("courseForm.levelPlaceholder")}/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="beginner">{t("courseForm.levels.beginner")}</SelectItem>
                                <SelectItem value="intermediate">{t("courseForm.levels.intermediate")}</SelectItem>
                                <SelectItem value="advanced">{t("courseForm.levels.advanced")}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.series")}</label>
                    <Input placeholder={t("courseForm.seriesPlaceholder")}/>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.duration")}</label>
                    <Input placeholder={t("courseForm.durationPlaceholder")}/>
                </div>
            </div>

            <div className="space-y-6">
                <div className="border border-gray-300 rounded-lg h-40 flex items-center justify-center cursor-pointer">
                    <div className="text-center text-gray-400">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 mx-auto mb-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v4h16v-4M4 12l8-8 8 8"
                            />
                        </svg>
                        <p className="text-sm">{t("courseForm.uploadThumbnail")}</p>
                        <p className="text-xs text-gray-400">{t("courseForm.thumbnailFormat")}</p>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.skillsLabel")}</label>
                    <div className="flex flex-row gap-2">
                        <Input placeholder={t("courseForm.skillsPlaceholder")}/>
                        <div className="w-10 h-10 bg-primary flex justify-center items-center rounded-sm">
                            <Plus className="text-white "/>
                        </div>
                    </div>
                </div>


                <div>
                    <label className="block text-sm font-medium mb-2">{t("courseForm.learningObjectives")}</label>
                    <div className="flex flex-row gap-2">
                        <Input placeholder={t("courseForm.learningObjectivesPlaceholder")}/>
                        <div className="w-10 h-10 bg-primary flex justify-center items-center rounded-sm">
                            <Plus className="text-white "/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseForm;
