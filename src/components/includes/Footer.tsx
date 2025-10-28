import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Facebook, Twitter, Instagram, Linkedin, MessageCircle } from "lucide-react";
import logo from "@/assets/images/logo-footer.png";
import React from "react";
import { useTranslation } from "react-i18next";
import ChatWidget from "@/components/includes/ChatWidget.tsx";

const Footer = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const links = {
        about: {
            title: t("footer.aboutTitle"),
            items: [
                t("footer.webDev"),
                t("footer.dataScience"),
                t("footer.other"),
                t("footer.aboutUs"),
                t("footer.whoWeAre"),
                t("footer.successStories"),
                t("footer.helpCenter"),
                t("footer.neuroSupports"),
            ],
        },
        contact: {
            title: t("footer.contactTitle"),
            items: [
                t("footer.allCourses"),
                t("footer.aboutUs"),
                t("footer.digitalMarketing"),
                t("footer.healthWellness"),
            ],
        },
    };

    return (
        <footer className="bg-navy text-navy-foreground" dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="container px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-3">
                                <img src={logo} alt="Logo"  />
                            </div>
                        </div>
                        <p className="text-navy-foreground/70 text-sm mb-4 leading-relaxed">
                            {t("footer.description")}
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-8 h-8 rounded-lg bg-navy-foreground/10 hover:bg-navy-foreground/20 flex items-center justify-center transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg bg-navy-foreground/10 hover:bg-navy-foreground/20 flex items-center justify-center transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg bg-navy-foreground/10 hover:bg-navy-foreground/20 flex items-center justify-center transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-lg bg-navy-foreground/10 hover:bg-navy-foreground/20 flex items-center justify-center transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">{links.about.title}</h3>
                        <ul className="space-y-2">
                            {links.about.items.map((item, index) => (
                                <li key={index}>
                                    <a href="#" className="text-navy-foreground/70 hover:text-navy-foreground text-sm transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">{links.contact.title}</h3>
                        <ul className="space-y-2">
                            {links.contact.items.map((item, index) => (
                                <li key={index}>
                                    <a href="#" className="text-navy-foreground/70 hover:text-navy-foreground text-sm transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">{t("footer.newsletterTitle")}</h3>
                        <p className="text-navy-foreground/70 text-sm mb-4">{t("footer.newsletterDescription")}</p>
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                placeholder={t("footer.emailPlaceholder")}
                                className="bg-navy-foreground/10 border-navy-foreground/20 text-navy-foreground placeholder:text-navy-foreground/50"
                            />
                            <Button variant="default">{t("footer.subscribe")}</Button>
                        </div>
                        <div className="mt-4 text-sm text-navy-foreground/70">
                            <p>{t("footer.email")}</p>
                            <p className="mt-1">{t("footer.phone")}</p>
                            <p className="mt-1">{t("footer.address")}</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-navy-foreground/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-navy-foreground/70">
                        <div>{t("footer.rightsReserved")}</div>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-navy-foreground transition-colors">{t("footer.privacyPolicy")}</a>
                            <a href="#" className="hover:text-navy-foreground transition-colors">{t("footer.termsOfUse")}</a>
                            <a href="#" className="hover:text-navy-foreground transition-colors">{t("footer.accessibility")}</a>
                        </div>
                        <div className="text-xs">{t("footer.madeWithLove")}</div>
                    </div>
                </div>
            </div>

            <ChatWidget/>

            {/*<div className="fixed bottom-8 left-8 z-50">*/}
            {/*    <Button size="lg" className="rounded-full w-14 h-14 shadow-lg px-0">*/}
            {/*        <MessageCircle className="w-6 h-6" />*/}
            {/*    </Button>*/}
            {/*</div>*/}
        </footer>
    );
};

export default Footer;
