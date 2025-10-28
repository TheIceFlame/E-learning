import {Button} from "@/components/ui/button.tsx";
import {Search} from "lucide-react";
import React, {useEffect, useState} from 'react';
import {useTranslation} from "react-i18next";
import logo from "@/assets/images/Logo-nav.png";
import logged_avatar from "@/assets/images/user-avatar.png";
import supp from "@/assets/images/support.png";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {Link, useLocation, useNavigate} from "react-router-dom";

const Header = () => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language)
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const handleChangeLanguage = (newLanguage: string) => {
        setCurrentLanguage(newLanguage);
        changeLanguage(newLanguage);
        localStorage.setItem("language", newLanguage);
    };
    const navigate = useNavigate();

    const handleProfile = () => {
        navigate('/profile');
    };

    const handleUserLogout = () => {
        localStorage.removeItem("user");
        navigate('/');
        setIsLoggedIn(false);
    };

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

    useEffect(() => {
        const user = localStorage.getItem("user");
        setIsLoggedIn(!!user);
    }, []);

    return (
        <header className="border-b bg-card sticky top-0 z-50" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="Logo" loading="lazy"/>
                        <div className="w-0.5 h-14 bg-gray-200"></div>
                        <img src={supp} alt="supp" loading="lazy"/>
                    </div>
                    <div className="hidden lg:flex items-center gap-2 bg-secondary px-4 py-2 rounded-lg">
                        <Search className="w-4 h-4 text-muted-foreground"/>
                        <input
                            type="text"
                            placeholder={t("searchCourses")}
                            className="bg-transparent border-none outline-none text-sm w-96"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        {!isLoggedIn && (
                            <>
                                <Link to="/signup">
                                    <Button size="sm">
                                        {t("signUp")}
                                    </Button>
                                </Link>
                                <Link to="/signin">
                                    <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                                        {t("signIn")}
                                    </Button>
                                </Link>
                            </>
                        )}
                        {isLoggedIn && (
                            <>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <div className="w-10 h-10 rounded-full bg-primary">
                                            <img src={logged_avatar} className="w-full h-full rounded-full" alt="photo" loading="lazy"/>
                                        </div>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-48">
                                        {isUserRole('user') && (
                                            <DropdownMenuItem onClick={handleProfile} className="cursor-pointer hover:bg-primary hover:text-white">
                                                <span className="w-full text-center">{t("profile")}</span>
                                            </DropdownMenuItem>
                                        )}

                                        <DropdownMenuItem onClick={handleUserLogout} className="cursor-pointer text-destructive  hover:bg-destructive hover:text-white">
                                            <span className="w-full text-center">{t("logout")}</span>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </>
                        )}
                        <div className="flex items-center gap-3 text-xl">
                            <span className={`cursor-pointer ${currentLanguage === 'ar' ? 'text-primary font-semibold' : 'text-gray-500 font-light'}`} onClick={() => handleChangeLanguage('ar')}>Ar</span>
                            <span>/</span>
                            <span className={`cursor-pointer ${currentLanguage === 'en' ? 'text-primary font-semibold' : ''}`} onClick={() => handleChangeLanguage('en')}>En</span>
                        </div>
                    </div>

                </div>
            </div>
        </header>
    );
};

export default Header;
