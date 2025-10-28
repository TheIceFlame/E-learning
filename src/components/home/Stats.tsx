import { useTranslation } from "react-i18next";

const Stats = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const stats = [
        { value: "4.8/5", label: t("stats.founderRating") },
        { value: "94%", label: t("stats.successRate") },
        { value: "2,500+", label: t("stats.freeCourses") },
        { value: "500K+", label: t("stats.learners") },
    ];

    return (
        <section className="py-16 bg-navy text-navy-foreground" dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {t("stats.title")}
                    </h2>
                    <p className="text-navy-foreground/80 max-w-2xl mx-auto">
                        {t("stats.subtitle")}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl md:text-5xl font-bold mb-2">
                                {stat.value}
                            </div>
                            <div className="text-navy-foreground/70 text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
