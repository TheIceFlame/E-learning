import * as React from "react";
import {useTranslation} from "react-i18next";
import CourseCardAdmin from "@/components/admin/CourseCardAdmin.tsx";
import {IoAddCircleOutline} from "react-icons/io5";
import {Input} from "@/components/ui/input.tsx";
import {cn} from "@/lib/utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {Upload} from "lucide-react";
import {useState} from "react";

const courses = [
    {
        id: 1,
        title: "Test",
        code: "TEST/CS2025/2025_TT",
        students: 0,
        since: "Week ago",
        status: "draft",
    },
    {
        id: 2,
        title: "UX Research",
        code: "TEST/CS2025/2025_TT",
        students: 156,
        since: "2 days ago",
        status: "published",
    },
];

const CoursePageAdmin = () => {
    const {t, i18n} = useTranslation();
    const [isExpanded, setIsExpanded] = useState(false);
    const currentLanguage = i18n.language;
    const isRTL = currentLanguage === "ar";
    const [image, setImage] = React.useState<File | null>(null);
    return (
        <div className="min-h-screen bg-gray-50" dir={isRTL ? "rtl" : "ltr"}>
            <div className="flex flex-col gap-6 mx-auto  ">

                <div className="bg-gray-100 border rounded-xl p-4 ">
                    <div className="flex justify-between items-center">
                        <div className="flex flex-row gap-2 items-center">
                            <div
                                className="flex items-center justify-center gap-2 bg-gray-50 border rounded-full shadow-sm hover:bg-gray-50 transition w-10 h-10">
                                <IoAddCircleOutline className="w-7 h-7"/>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-gray-700">{t("courses.createNewCourse")}</span>
                                <span className="text-gray-700 text-sm">{t("courses.createNewCourseSub")}</span>
                            </div>
                        </div>

                        <h2 className="font-semibold text-gray-700 cursor-pointer underline" onClick={()=> setIsExpanded((prev)=>!prev)}>{isExpanded?t("Minimize"):t("courses.category")}</h2>
                    </div>


                    <div
                        className={cn(
                            "overflow-hidden transition-all duration-500",
                            isExpanded ? "max-h-[2000px] opacity-100 mt-4" : "max-h-0 opacity-0"
                        )}
                    >
                        <div className="flex flex-col py-3">

                            <div
                                className="mb-4 text-sm text-muted-foreground bg-blue-50 border border-blue-200 rounded-md p-3">
                                <span
                                    className="font-medium">{t("courseForm.institutionName")}</span> {t("courseForm.institutionNotice")}
                            </div>


                            <div className="mb-4">
                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    {t("courseForm.courseName")}
                                </label>
                                <Input placeholder={t("courseForm.courseNamePlaceholder")}/>
                            </div>


                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        {t("courseForm.institution")}
                                    </label>
                                    <Input placeholder={t("courseForm.institutionPlaceholder")}/>
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        {t("courseForm.courseCode")}
                                    </label>
                                    <Input placeholder={t("courseForm.courseCodePlaceholder")}/>
                                </div>
                            </div>


                            <div className="mb-4">
                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    {t("courseForm.session")}
                                </label>
                                <Input placeholder={t("courseForm.sessionPlaceholder")}/>
                            </div>


                            <div className="mb-6">
                                <label className="block mb-3 text-sm font-medium text-gray-700">
                                    {t("courseForm.thumbnail")}
                                </label>
                                <div
                                    className={cn(
                                        "flex flex-col items-center justify-center w-full border-2 border-dashed rounded-lg p-6 bg-background text-center cursor-pointer transition hover:border-primary/60",
                                        image && "border-primary bg-muted/20"
                                    )}
                                    onClick={() => document.getElementById("fileInput")?.click()}
                                >
                                    {image ? (
                                        <p className="text-sm text-gray-700">{image.name}</p>
                                    ) : (
                                        <>
                                            <Upload className="w-6 h-6 mb-2 text-gray-500"/>
                                            <p className="text-sm text-gray-600">{t("courseForm.uploadThumbnail")}</p>
                                            <p className="text-xs text-gray-400">{t("courseForm.thumbnailHint")}</p>
                                        </>
                                    )}
                                </div>
                                <input
                                    id="fileInput"
                                    type="file"
                                    accept="image/png, image/jpeg"
                                    className="hidden"
                                    onChange={(e) =>
                                        setImage(e.target.files && e.target.files.length > 0 ? e.target.files[0] : null)
                                    }
                                />
                            </div>


                            <div className="flex justify-end gap-3">
                                <Button variant="secondary">{t("courseForm.cancel")}</Button>
                                <Button>{t("courseForm.createCourse")}</Button>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-gray-700 mb-2">{t("courses.myCourses")}</h3>
                        <p className="text-sm text-gray-500 mb-4">
                            {t("courses.showingCourses", {count: courses.length})}
                        </p>
                    </div>
                    <input
                        type="text"
                        placeholder={t("courses.searchPlaceholder")}
                        className="bg-gray-100 rounded-xl px-4 py-2 w-72 outline-none text-sm"
                    />
                </div>


                <div className="flex flex-wrap gap-4">
                    {courses.map((course) => (
                        <CourseCardAdmin key={course.id} course={course}/>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CoursePageAdmin;
