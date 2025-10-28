import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const { t, i18n: { changeLanguage, language } } = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const user = localStorage.getItem("user");
        setIsLoggedIn(!!user);
    }, []);

    const getUserRole = (): string | null => {
        const userStr = localStorage.getItem("user");
        if (!userStr) return null;

        try {
            const user = JSON.parse(userStr);
            return user.role || null;
        } catch (error) {
            console.error("Failed to parse user from localStorage", error);
            return null;
        }
    };


    const isUserRole = (roleToCheck: string): boolean => {
        const role = getUserRole();
        return role === roleToCheck;
    };


    const isMySpaceActive =
        location.pathname === "/my-space" || location.pathname === "/my-space-instructor";

    return (
        <nav className="w-full py-5 px-8" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
            <div className="flex justify-start items-center gap-8">
                <Link to="/">
                    <span
                        className={`text-lg font-medium transition-colors ${
                            isMySpaceActive
                                ? "text-gray-700 hover:text-gray-900"
                                : "text-teal-600 border-b-2 border-teal-600 pb-1 hover:text-teal-700"
                        }`}
                    >
                        {t("discover")}
                    </span>
                </Link>

                {isLoggedIn && (
                    <Link to={isUserRole('user')?'/my-space':'/my-space-instructor'}>
                        <span
                            className={`text-lg font-medium transition-colors ${
                                isMySpaceActive
                                    ? "text-teal-600 border-b-2 border-teal-600 pb-1 hover:text-teal-700"
                                    : "text-gray-700 hover:text-gray-900"
                            }`}
                        >
                            {t("myspace")}
                        </span>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
