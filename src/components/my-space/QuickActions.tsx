import React, { useState } from 'react';
import { useTranslation } from "react-i18next";

const QuickActions = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    return (
        <div
            className="bg-white rounded-2xl shadow p-6 space-y-3 special-border"
            dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}
        >
            <h3 className="font-semibold text-gray-700 mb-2">
                {t("quickActions.title")}
            </h3>

            <div className="w-full border-2 rounded-lg px-3 py-4 text-black flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 4.66406V13.9974" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2.00065 12C1.82384 12 1.65427 11.9298 1.52925 11.8047C1.40422 11.6797 1.33398 11.5101 1.33398 11.3333V2.66667C1.33398 2.48986 1.40422 2.32029 1.52925 2.19526C1.65427 2.07024 1.82384 2 2.00065 2H5.33398C6.04123 2 6.71951 2.28095 7.2196 2.78105C7.7197 3.28115 8.00065 3.95942 8.00065 4.66667C8.00065 3.95942 8.2816 3.28115 8.7817 2.78105C9.2818 2.28095 9.96007 2 10.6673 2H14.0007C14.1775 2 14.347 2.07024 14.4721 2.19526C14.5971 2.32029 14.6673 2.48986 14.6673 2.66667V11.3333C14.6673 11.5101 14.5971 11.6797 14.4721 11.8047C14.347 11.9298 14.1775 12 14.0007 12H10.0007C9.47022 12 8.96151 12.2107 8.58644 12.5858C8.21136 12.9609 8.00065 13.4696 8.00065 14C8.00065 13.4696 7.78994 12.9609 7.41486 12.5858C7.03979 12.2107 6.53108 12 6.00065 12H2.00065Z" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t("quickActions.browseCourses")}
            </div>

            <div className="w-full border-2 rounded-lg px-3 py-4 text-black flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.6673 14V12.6667C10.6673 11.9594 10.3864 11.2811 9.88627 10.781C9.38617 10.281 8.70789 10 8.00065 10H4.00065C3.29341 10 2.61513 10.281 2.11503 10.781C1.61494 11.2811 1.33398 11.9594 1.33398 12.6667V14" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10.666 2.08594C11.2379 2.23418 11.7443 2.56811 12.1058 3.03531C12.4673 3.50251 12.6635 4.07653 12.6635 4.66727C12.6635 5.25801 12.4673 5.83203 12.1058 6.29923C11.7443 6.76643 11.2379 7.10036 10.666 7.2486" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14.666 13.9993V12.6659C14.6656 12.0751 14.4689 11.5011 14.1069 11.0341C13.7449 10.5672 13.2381 10.2336 12.666 10.0859" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.00065 7.33333C7.47341 7.33333 8.66732 6.13943 8.66732 4.66667C8.66732 3.19391 7.47341 2 6.00065 2C4.52789 2 3.33398 3.19391 3.33398 4.66667C3.33398 6.13943 4.52789 7.33333 6.00065 7.33333Z" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t("quickActions.joinStudyGroup")}
            </div>

            <div className="w-full border-2 rounded-lg px-3 py-4 text-black flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.3178 8.59375L11.3278 14.2778C11.3391 14.3447 11.3298 14.4135 11.3009 14.4749C11.2721 14.5364 11.2252 14.5875 11.1665 14.6216C11.1077 14.6557 11.04 14.671 10.9724 14.6656C10.9047 14.6601 10.8403 14.6341 10.7878 14.5911L8.40117 12.7997C8.28595 12.7137 8.14599 12.6672 8.00217 12.6672C7.85835 12.6672 7.71838 12.7137 7.60317 12.7997L5.2125 14.5904C5.16005 14.6334 5.09574 14.6593 5.02816 14.6648C4.96059 14.6702 4.89295 14.655 4.83428 14.621C4.7756 14.587 4.72868 14.536 4.69978 14.4746C4.67088 14.4133 4.66136 14.3446 4.6725 14.2778L5.68183 8.59375" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8 9.33594C10.2091 9.33594 12 7.54508 12 5.33594C12 3.1268 10.2091 1.33594 8 1.33594C5.79086 1.33594 4 3.1268 4 5.33594C4 7.54508 5.79086 9.33594 8 9.33594Z" stroke="#0A0A0A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t("quickActions.viewCertificates")}
            </div>
        </div>
    );
};

export default QuickActions;
