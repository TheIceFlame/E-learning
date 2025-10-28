import * as React from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input.tsx";
import { useTranslation } from "react-i18next";
import {Plus} from "lucide-react";
const CourseProgramManager = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [unitTitle, setUnitTitle] = useState("");

    const handleAddUnit = () => {
        console.log(`Attempting to add unit: ${unitTitle}`);
    };

    return (
        <div
            className="p-4 sm:p-6 md:p-8 bg-white "
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            <header className="flex justify-start mb-6">
                <h1 className="text-xl font-bold text-gray-800">
                    {t("courseProgram.header")}
                </h1>
            </header>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 sm:p-6 md:p-8">
                <div className="mb-6">
                    <Input
                        placeholder={t("courseProgram.unitPlaceholder")}
                        value={unitTitle}
                        onChange={(e) => setUnitTitle(e.target.value)}
                        className={cn(
                            currentLanguage === "ar"
                                ? "text-right"
                                : "text-left",
                            "bg-gray-100 text-gray-700 placeholder-gray-500 focus:ring-gray-300"
                        )}
                    />
                </div>

                <button
                    onClick={handleAddUnit}
                    className="w-full flex justify-center gap-2 items-center py-4 px-4 bg-gray-900 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-opacity-50 transition duration-200"
                >
                    <span className="text-lg"><Plus/></span>
                    <span>{t("courseProgram.addUnit")}</span>
                </button>
            </div>
        </div>
    );
};

export default CourseProgramManager;
