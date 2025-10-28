import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const Testimonials = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const testimonials = [
        {
            name: "Karim Cherni",
            role: t("testimonials.role1"),
            rating: 5,
            comment: t("testimonials.comment1"),
        },
        {
            name: "Sara Ben Romdhane",
            role: t("testimonials.role2"),
            rating: 5,
            comment: t("testimonials.comment2"),
        },
        {
            name: "Omar Jlassi",
            role: t("testimonials.role3"),
            rating: 5,
            comment: t("testimonials.comment3"),
        },
    ];

    return (
        <section className="py-16 bg-background" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
            <div className="px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("testimonials.title")}</h2>
                    <p className="text-muted-foreground">{t("testimonials.subtitle")}</p>
                </div>

                {/* Swiper Carousel */}
                <Swiper
                    effect="coverflow"
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView="auto"
                    loop={true}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    coverflowEffect={{
                        rotate: 30,
                        stretch: 0,
                        depth: 100,
                        modifier: 1.5,
                        slideShadows: false,
                    }}
                    pagination={{ clickable: true }}
                    modules={[EffectCoverflow, Pagination, Autoplay]}
                    className="max-w-5xl mx-auto"
                >
                    {testimonials.map((testimonial, index) => (
                        <SwiperSlide key={index} className="max-w-md">
                            <div className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
                                <div className="flex flex-col items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple flex items-center justify-center text-white font-bold text-lg">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold">{testimonial.name}</div>
                                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                                    </div>
                                </div>

                                <div className="flex justify-center gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-orange text-orange" />
                                    ))}
                                </div>

                                <div className="relative">
                                    <span className="text-6xl text-primary/10 absolute -top-2 -right-2">"</span>
                                    <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                                        {testimonial.comment}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Testimonials;
