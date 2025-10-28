import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";

const Filter = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    return (
        <div
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
            className="flex items-center gap-4 w-full mx-auto mt-8 px-4"
        >


            <Input
                type="text"
                placeholder={t("filter.searchPlaceholder")}
                className="flex-1 border-gray-200 rounded-lg px-4 py-2 text-sm"
            />

            <div className="relative w-48">
                <select
                    className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 appearance-none focus:ring-2 focus:ring-teal-500 w-full"
                >
                    <option>{t("filter.allCategories")}</option>
                    <option>{t("filter.forums")}</option>
                    <option>{t("filter.courses")}</option>
                </select>

                <ChevronDown
                    className={`absolute top-1/2 transform -translate-y-1/2 ${
                        currentLanguage === "ar" ? "left-3" : "right-3"
                    } w-4 h-4 text-gray-500 pointer-events-none`}
                />
            </div>
        </div>
    );
};

export default Filter;
