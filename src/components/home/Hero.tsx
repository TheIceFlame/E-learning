import { Button } from "@/components/ui/button.tsx";
import { Users, BookOpen, Globe, Star, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

const Hero = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const stats = [
        {
            icon: Users,
            value: "140,000+",
            label: t("hero.learners"),
            color: "text-purple",
        },
        {
            icon: BookOpen,
            value: "2,500+",
            label: t("hero.courses"),
            color: "text-purple",
        },
        {
            icon: Globe,
            value: "50+",
            label: t("hero.partners"),
            color: "text-purple",
        },
        {
            icon: Star,
            value: "4.8/5",
            label: t("hero.rating"),
            color: "text-purple",
        },
    ];

    return (
        <section className="py-16 lg:py-24 bg-gradient-to-b from-background to-secondary/30" dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="px-4">
                <div className="text-center max-w-4xl mx-auto mb-12">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        {t("hero.title")}
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                        {t("hero.subtitle")}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button size="lg" className="gap-2">
                            {t("hero.getStarted")}
                        </Button>
                        <Button size="lg" variant="outline" className="gap-2">
                            <Play className="w-4 h-4" />
                            {t("hero.watchDemo")}
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div
                                className={`colorful-bg w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center mb-4 mx-auto`}
                            >
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                                <div className="text-sm text-muted-foreground">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
