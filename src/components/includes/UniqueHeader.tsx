import {Button} from "@/components/ui/button.tsx";
import {Search} from "lucide-react";
import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import logo from "@/assets/images/Logo-nav.png";
import supp from "@/assets/images/support.png";
import {changeLanguage} from "i18next";
import {Link} from "react-router-dom";

const Header = () => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language)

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
                        <Link to="/signup">
                            <Button size="sm">
                                {t("signUp")}
                            </Button>
                        </Link>
                        <Link to="/signin">
                            <Button variant="outline" size="sm" className="border-primary text-primary">
                                {t("signIn")}
                            </Button>
                        </Link>

                    </div>

                </div>
            </div>
        </header>
    );
};

export default Header;
