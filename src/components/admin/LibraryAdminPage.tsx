import * as React from "react";
import {useTranslation} from "react-i18next";

import {Input} from "@/components/ui/input.tsx";
import {cn} from "@/lib/utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {Upload} from "lucide-react";
import {useState} from "react";
import {FaBookBookmark} from "react-icons/fa6";
import {IoInformationCircleOutline} from "react-icons/io5";


const LibraryPage = () => {
    const {t, i18n} = useTranslation();
    const [isExpanded, setIsExpanded] = useState(false);
    const currentLanguage = i18n.language;
    const isRTL = currentLanguage === "ar";
    const [image, setImage] = React.useState<File | null>(null);
    return (
        <div className="min-h-screen bg-gray-50" dir={isRTL ? "rtl" : "ltr"}>
            <div className="flex flex-col gap-6 mx-auto ">

                <div className="blueish border rounded-xl p-4 ">
                    <div className="flex justify-between items-center">
                        <div className="flex flex-row gap-2 items-center">
                            <div
                                className="text-blue-600 flex items-center justify-center gap-2 blueish-700 border rounded-full shadow-sm transition w-10 h-10">
                                <FaBookBookmark className="w-5 h-5"/>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-gray-700">{t("library.newlibrary")}</span>
                                <span className="text-gray-700 text-sm">{t("library.newlibrarydescription")}</span>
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
                        <div

                            className="w-full  mx-auto bg-muted/40 rounded-xl border p-6 md:p-8 "
                        >


                            <div className="mb-6 text-sm text-muted-foreground bg-blue-50 border border-blue-200 rounded-md p-4 leading-relaxed flex flex-row items-start gap-2">
                                <IoInformationCircleOutline className="text-2xl"/>
                                <div className="flex flex-col">
                                    <span className="font-medium text-gray-700">{t("library.whatIsLibrary")}</span>
                                    {t("library.whatIsLibraryDescription")}
                                </div>

                            </div>


                            <div className="mb-4">
                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    {t("library.name")}
                                </label>
                                <Input placeholder={t("library.namePlaceholder")} />
                            </div>


                            <div className="grid md:grid-cols-2 gap-4 mb-8">
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        {t("library.id")}
                                    </label>
                                    <Input placeholder={t("library.idPlaceholder")} />
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        {t("library.organization")}
                                    </label>
                                    <Input placeholder={t("library.organizationPlaceholder")} />
                                    <p className="text-xs text-gray-400 mt-1">
                                        {t("library.organizationHint")}
                                    </p>
                                </div>
                            </div>


                            <div className="flex justify-end gap-3">
                                <Button variant="secondary">{t("library.cancel")}</Button>
                                <Button className="flex items-center gap-2">
                                    <span>{t("library.create")}</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row justify-center items-center h-52">
                    <span>{t("library.emptyState")}</span>
                </div>


            </div>
        </div>
    );
};

export default LibraryPage;
