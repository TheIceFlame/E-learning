import {
    Zap,
    Users,
    Award,
    Clock,
    Globe,
    Target,
    BookOpen,
    Heart,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const WhyChooseUs = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const features = [
        {
            icon: Zap,
            title: t("whyChooseUs.features.interactiveLearning.title"),
            description: t("whyChooseUs.features.interactiveLearning.description"),
            color: "bg-purple/10 text-purple",
        },
        {
            icon: Users,
            title: t("whyChooseUs.features.supportiveCommunity.title"),
            description: t("whyChooseUs.features.supportiveCommunity.description"),
            color: "bg-primary/10 text-primary",
        },
        {
            icon: Award,
            title: t("whyChooseUs.features.certifiedExcellence.title"),
            description: t("whyChooseUs.features.certifiedExcellence.description"),
            color: "bg-orange/10 text-orange",
        },
        {
            icon: Clock,
            title: t("whyChooseUs.features.flexibleSchedule.title"),
            description: t("whyChooseUs.features.flexibleSchedule.description"),
            color: "bg-primary/10 text-primary",
        },
        {
            icon: Globe,
            title: t("whyChooseUs.features.globalPerspective.title"),
            description: t("whyChooseUs.features.globalPerspective.description"),
            color: "bg-green/10 text-green",
        },
        {
            icon: Heart,
            title: t("whyChooseUs.features.expertSupport.title"),
            description: t("whyChooseUs.features.expertSupport.description"),
            color: "bg-pink/10 text-pink",
        },
        {
            icon: BookOpen,
            title: t("whyChooseUs.features.richResources.title"),
            description: t("whyChooseUs.features.richResources.description"),
            color: "bg-orange/10 text-orange",
        },
        {
            icon: Target,
            title: t("whyChooseUs.features.skillBasedLearning.title"),
            description: t("whyChooseUs.features.skillBasedLearning.description"),
            color: "bg-accent/10 text-accent",
        },
        {
            icon: Heart,
            title: t("whyChooseUs.features.equalityFocus.title"),
            description: t("whyChooseUs.features.equalityFocus.description"),
            color: "bg-pink/10 text-pink",
        },
    ];

    return (
        <section className="py-16 bg-secondary/30" dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {t("whyChooseUs.title")}
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        {t("whyChooseUs.subtitle")}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-card rounded-2xl p-6 hover:shadow-lg transition-shadow"
                        >
                            <div
                                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-4`}
                            >
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
