import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input.tsx";
import { useTranslation } from "react-i18next";

const PriceManager = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [unitTitle, setUnitTitle] = useState("");
    const [coursePrice, setCoursePrice] = useState("");
    const [originalPrice, setOriginalPrice] = useState("");
    const [isAdding, setIsAdding] = useState(false);

    const handleAddUnit = () => {
        if (!unitTitle.trim()) {
            alert(t("priceManager.enterUnitTitle"));
            return;
        }
        setIsAdding(true);

        setTimeout(() => {
            console.log(`Adding unit: ${unitTitle}`);
            setUnitTitle("");
            setIsAdding(false);
            alert(t("priceManager.unitAdded", { title: unitTitle }));
        }, 1000);
    };

    const buttonContent = useMemo(
        () => (
            <span className="flex items-center">
        <span className="text-xl leading-none ml-2">+</span>
                {t("priceManager.addUnit")}
      </span>
        ),
        [t]
    );

    const handlePriceChange = (setter) => (e) => {
        const value = e.target.value.replace(/[^0-9.]/g, "");
        setter(value);
    };

    return (
        <div
            className="p-4 sm:p-8 md:p-12 bg-gray-50 min-h-screen"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >
            <div className="mx-auto max-w-2xl rounded-2xl p-6 sm:p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    {t("priceManager.header")}
                </h2>

                <div className="mb-6">
                    <label
                        htmlFor="course-price"
                        className="block text-base font-semibold text-gray-700 mb-2"
                    >
                        {t("priceManager.coursePrice")} <span className="text-red-500">*</span>
                    </label>
                    <Input
                        id="course-price"
                        type="text"
                        placeholder={t("priceManager.coursePricePlaceholder")}
                        value={coursePrice}
                        onChange={handlePriceChange(setCoursePrice)}
                        className="p-4 bg-gray-100 border-transparent rounded-xl h-auto text-lg placeholder:text-gray-500 text-gray-800 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-gray-300"
                    />
                </div>

                <div className="mb-6">
                    <label
                        htmlFor="original-price"
                        className="block text-base font-semibold text-gray-700 mb-2"
                    >
                        {t("priceManager.originalPrice")}
                    </label>
                    <Input
                        id="original-price"
                        type="text"
                        placeholder={t("priceManager.originalPricePlaceholder")}
                        value={originalPrice}
                        onChange={handlePriceChange(setOriginalPrice)}
                        className="p-4 bg-gray-100 border-transparent rounded-xl h-auto text-lg placeholder:text-gray-500 text-gray-800 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-gray-300"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                        {t("priceManager.optionalNote")}
                    </p>
                </div>

                <div className="colorful-bg p-6 rounded-xl border border-purple-200">
                    <h3 className="text-lg font-bold text-purple-800 mb-4">
                        {t("priceManager.tipsHeader")}
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                        <li>{t("priceManager.tip1")}</li>
                        <li>{t("priceManager.tip2")}</li>
                        <li>{t("priceManager.tip3")}</li>
                        <li>{t("priceManager.tip4")}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PriceManager;
