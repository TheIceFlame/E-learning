import * as React from "react";
import { cn } from "@/lib/utils";
import {useTranslation} from "react-i18next";

interface TitleSubtitleProps {
    title: string;
    subtitle?: string;
    className?: string; // optional, for additional styling
}

const TitleSubtitle = React.forwardRef<HTMLDivElement, TitleSubtitleProps>(
    ({ title, subtitle, className }, ref) => {
        const { t, i18n } = useTranslation();
        const currentLanguage = i18n.language;
        return (
            <div ref={ref} className={cn("flex flex-col px-4", className)}  dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
                {subtitle && <p className="text-sm md:text-base text-gray-500 mt-1">{subtitle}</p>}
            </div>
        );
    }
);

TitleSubtitle.displayName = "TitleSubtitle";

export { TitleSubtitle };
