import {Dialog, DialogContent} from "@/components/ui/dialog";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Star, Users, Clock, X, BookOpen, Globe, Download, Award, Heart} from "lucide-react";
import {useState} from "react";
import {Course} from "@/components/interfaces/data.tsx";
import {useTranslation} from "react-i18next";
import avatar from "@/assets/images/avatar.png";

interface CoursePreviewDialogProps {
    course: Course;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const CoursePreviewDialog = ({course, open, onOpenChange}: CoursePreviewDialogProps) => {
    const {t, i18n} = useTranslation();
    const currentLanguage = i18n.language;
    const [activeTab, setActiveTab] = useState("overview");

    if (!course) return null;

    const tabs = ["overview", "curriculum", "instructor"];


    console.log(course)

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto p-0">

                <div className="relative" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>

                    <button
                        onClick={() => onOpenChange(false)}
                        className={`absolute top-4 z-10 w-8 h-8 rounded-full bg-gray-700/80 hover:bg-gray-600 flex items-center justify-center transition-colors ${currentLanguage != 'ar' ? 'right-3' : 'left-3'}`}
                    >
                        <X className="w-5 h-5 text-white"/>
                    </button>

                    {/* Header */}
                    <div className="relative h-48 bg-gradient-to-br p-8">
                        <img src={course.img} className='w-full h-full absolute top-0 left-0 object-cover'
                             alt={course.title}/>
                        <div className="bg-thirdly-op-70 w-full h-full absolute top-0 left-0"></div>
                        <div className="relative">
                            <h2 className="text-3xl font-bold text-white mb-2">{t("course.title")}</h2>
                            <p className="text-gray-300 text-sm mb-4">{t("course.instructor")}</p>
                            <div
                                className="flex items-center justify-start gap-6 text-white text-sm blacky-transparent w-max px-3 py-3 rounded-xl">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4"/>
                                    <span>{t("course.duration")}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4"/>
                                    <span>{t("course.learners", {count: course.learners})}</span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 rounded">
                                    <Star className="w-4 h-4 fill-amber-500 border-amber-500"/>
                                    <span className="font-bold">{course.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="px-8 py-3">
                        <div
                            className="bg-gray-300 rounded-xl flex flex-row justify-between items-center py-2 px-3">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`py-2 px-2 text-sm font-medium transition-colors relative text-center w-full rounded-xl ${
                                        activeTab === tab ? "bg-white" : "text-gray-600 hover:text-gray-900"
                                    }`}
                                >
                                    {t(`course.tabs.${tab}`)}
                                </button>
                            ))}
                        </div>
                    </div>


                    <div className="p-8">
                        {activeTab === "overview" && (
                            <>
                                <div className="grid grid-cols-3 gap-4 mb-8">
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <BookOpen className="w-6 h-6 text-purple-600"/>
                                        <div className="flex flex-col">
                                            <div className="font-bold text-gray-900">{t("course.stats.units")}</div>
                                            <div className="text-sm text-gray-600">{t("course.stats.suitable")}</div>
                                        </div>
                                    </div>
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <Clock className="w-6 h-6 text-pink-600"/>
                                        <div className="flex flex-col">
                                            <div className="font-bold text-gray-900">{course.totalHours}</div>
                                            <div className="text-sm text-gray-600">{t("course.stats.selfPaced")}</div>
                                        </div>
                                    </div>
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <Award className="w-6 h-6 text-purple-600"/>
                                        <div className="flex flex-col">
                                            <div
                                                className="font-bold text-gray-900">{t("course.stats.certificate")}</div>
                                            <div className="text-sm text-gray-600">{t("course.stats.industry")}</div>
                                        </div>
                                    </div>
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <Globe className="w-6 h-6 text-green-600"/>
                                        <div className="flex flex-col">
                                            <div
                                                className="font-bold text-gray-900">{t("course.stats.lifetimeAccess")}</div>
                                            <div
                                                className="text-sm text-gray-600">{t("course.stats.learnYourPace")}</div>
                                        </div>
                                    </div>
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <Download className="w-6 h-6 text-blue-600"/>
                                        <div className="flex flex-col">
                                            <div
                                                className="font-bold text-gray-900">{t("course.stats.downloadable")}</div>
                                            <div className="text-sm text-gray-600">{t("course.stats.offline")}</div>
                                        </div>
                                    </div>
                                    <div
                                        className="colorful-bg p-4 rounded-lg flex flex-row justify-start items-center gap-4">
                                        <Users className="w-6 h-6 text-teal-600"/>
                                        <div className="flex flex-col">
                                            <div className="font-bold text-gray-900">{course.learners}</div>
                                            <div className="text-sm text-gray-600">{t("course.stats.learners")}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">{t("course.skills.title")}</h3>
                                    <div className="flex justify-start gap-2 flex-wrap">
                                        {course.skills.map((skill) => (
                                            <Badge
                                                key={skill}
                                                variant="secondary"
                                                className="hover:bg-opacity-100 colorful-bg text-purple"
                                            >
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">{t("course.description.title")}</h3>
                                    <p className="text-gray-700 leading-relaxed">{course.description}</p>
                                </div>
                            </>
                        )}

                        {activeTab === "curriculum" && (
                            <>
                                <div className="w-full p-4">
                                    <h2 className="text-gray-800 text-lg font-semibold mb-4">{t("course.curriculum.title")}</h2>
                                    <p className="text-gray-500 text-sm mb-6">{t("course.curriculum.details", {
                                        hours: 42,
                                        units: t("Training units")
                                    })}</p>

                                    {course.curriculum.map((section, index) => (
                                        <div key={index}
                                             className="border rounded-lg p-4 mb-4 flex justify-between items-center">
                                            <div>
                                                <h3 className="font-semibold text-gray-800">{t(`course.curriculum.sections.${section.key}.title`)}</h3>
                                                <p className="text-gray-500 text-sm">{t(`course.curriculum.sections.${section.key}.lessons`, {count: section.lessons})}</p>
                                            </div>
                                            <button
                                                className="flex items-center gap-2 px-3 py-1 border rounded text-teal-600 hover:bg-teal-50">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                                                     viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                          d="M14.752 11.168l-6.586-3.793A1 1 0 007 8.236v7.528a1 1 0 001.166.963l6.586-1.903a1 1 0 00.752-.964V12a1 1 0 00-.75-.832z"/>
                                                </svg>
                                                {t("course.curriculum.viewLesson")}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}


                        {activeTab === "instructor" && (
                            <div className="w-full p-4">
                                <div
                                    className="border rounded-lg p-6 flex flex-col md:flex-row items-start gap-6 bg-colorful-unique shadow-sm">

                                    <img src={avatar} alt="Hedi Cherni"
                                         className="w-12 h-12 rounded-full object-cover border-2 border-gray-300"/>


                                    <div className="flex flex-col">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-gray-900">{course.instructor.name}</h3>
                                            <p className="text-gray-700">
                                                {course.instructor.bio}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 mt-2 md:mt-0 text-sm text-gray-500 pt-3">
                                            <span>{t("course.instructor.coursesTaught", {count: course.instructor.coursesTaught})} 📚</span>
                                            <span>{t("course.instructor.studentsTrained", {count: course.instructor.studentsTrained})} 👥</span>
                                            <span>{t("course.instructor.rating")} {course.instructor.rating} ⭐</span>
                                        </div>

                                    </div>
                                </div>

                            </div>
                        )}

                        <div className="bg-[#1a1f3a] rounded-lg p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <span
                                            className="text-white text-3xl font-bold">{course.discountPrice} {t('TND')}</span>
                                        <span
                                            className="text-gray-400 text-sm line-through">{course.originalPrice} {t('TND')}</span>
                                        <Badge
                                            className="bg-white/20 text-white text-xs">{t("course.price.limitedTime")}</Badge>

                                    </div>
                                    <div className="flex items-center gap-2 justify-start">
                                        <span className="text-gray-300 text-sm">{t("course.price.moneyBack")}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Button
                                        className="bg-white text-gray-900 hover:bg-gray-100 font-bold">{t("course.price.enroll")}</Button>
                                    <Button variant="outline"
                                            className="bg-transparent text-white flex flex-row items-center hover:bg-white/10 gap-2">
                                        {t("course.price.addToWishlist")} <Heart className="w-4 h-4"/>
                                    </Button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </DialogContent>
        </Dialog>
    )
        ;
};

export default CoursePreviewDialog;
