import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Star, Users, Clock, Play } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import img1 from "@/assets/images/6.jpg";
import img2 from "@/assets/images/5.jpg";
import img3 from "@/assets/images/4.jpg";

import CoursePreviewDialog from "@/components/pop-ups/course-details.tsx";
import {Course, CourseCatalogProps} from "@/components/interfaces/data.tsx";

const CourseCatalog: React.FC<CourseCatalogProps> = ({ profile }) => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [activeCategory, setActiveCategory] = useState(t("catalog.popular"));

    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

    const categories = [
        t("catalog.all"),
        t("catalog.tech"),
        t("catalog.business"),
        t("catalog.health"),
        t("catalog.creativity"),
        t("catalog.webDev"),
        t("catalog.dataScience")
    ];

    const courses: Course[] = [
        {
            id: 1,
            title: t("catalog.course1.title"),
            instructor: {
                name: "Hedi Cherni",
                bio: t("course.instructor.bio"),
                photo: "/assets/instructors/hedi.jpg",
                experience: "10 سنوات في المجال",
                studentsTrained: 50,
                coursesTaught: 15,
                rating: 4.9
            },
            level: t("catalog.course1.level"),
            rating: 4.8,
            students: 15420,
            learners: 15420,
            duration: t("catalog.course1.duration"),
            totalHours: 42,
            price: 89,
            originalPrice: 129,
            discountPrice: 89,
            badge: t("catalog.course1.badge"),
            category: t("catalog.tech"),
            img: img1,
            skills: ["HTML", "CSS", "JavaScript", "React"],
            description: t("catalog.course1.description"),
            units: 12,
            certificate: t("catalog.course1.certificate"),
            lifetimeAccess: true,
            downloadable: true,
            curriculum: [
                { key: "intro", lessons: 8 },
                { key: "fundamentals", lessons: 12 },
                { key: "practical", lessons: 15 },
                { key: "advanced", lessons: 10 },
            ],
        },
        {
            id: 2,
            title: t("catalog.course2.title"),
            instructor: {
                name: "Hedi Cherni",
                bio: t("course.instructor.bio"),
                photo: "/assets/instructors/hedi.jpg",
                experience: "10 سنوات في المجال",
                studentsTrained: 50,
                coursesTaught: 15,
                rating: 4.9
            },
            level: t("catalog.course2.level"),
            rating: 4.7,
            students: 12850,
            learners: 12850,
            duration: t("catalog.course2.duration"),
            totalHours: 35,
            price: 79,
            originalPrice: 119,
            discountPrice: 79,
            badge: t("catalog.course2.badge"),
            category: t("catalog.tech"),
            img: img2,
            skills: ["Node.js", "Express", "MongoDB", "REST API"],
            description: t("catalog.course2.description"),
            units: 10,
            certificate: t("catalog.course2.certificate"),
            lifetimeAccess: true,
            downloadable: true,
            curriculum: [
                { key: "intro", lessons: 6 },
                { key: "fundamentals", lessons: 10 },
                { key: "practical", lessons: 12 },
                { key: "advanced", lessons: 7 },
            ],
        },
        {
            id: 3,
            title: t("catalog.course3.title"),
            instructor: {
                name: "Hedi Cherni",
                bio: t("course.instructor.bio"),
                photo: "/assets/instructors/hedi.jpg",
                experience: "10 سنوات في المجال",
                studentsTrained: 50,
                coursesTaught: 15,
                rating: 4.9
            },
            level: t("catalog.course3.level"),
            rating: 4.9,
            students: 9800,
            learners: 9800,
            duration: t("catalog.course3.duration"),
            totalHours: 28,
            price: 69,
            originalPrice: 109,
            discountPrice: 69,
            badge: t("catalog.course3.badge"),
            category: t("catalog.creativity"),
            img: img3,
            skills: ["Photoshop", "Illustrator", "Figma", "UI/UX Design"],
            description: t("catalog.course3.description"),
            units: 8,
            certificate: t("catalog.course3.certificate"),
            lifetimeAccess: true,
            downloadable: true,
            curriculum: [
                { key: "intro", lessons: 5 },
                { key: "fundamentals", lessons: 8 },
                { key: "practical", lessons: 10 },
                { key: "advanced", lessons: 5 },
            ],
        }
    ];



    return (
        <section className={profile?'bg-background':'py-16 bg-background'} dir={currentLanguage === 'ar'?'rtl':'ltr'}>
            <div className="px-4">

                {!profile && (
                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            {t("catalog.title")}
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            {t("catalog.subtitle")}
                        </p>


                        <div className="flex flex-wrap items-center justify-center gap-3 mt-8 mb-12">
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    variant={activeCategory === category ? "default" : "outline"}
                                    size="sm"
                                    className={`px-6 rounded-2xl transition-all ${
                                        activeCategory === category
                                            ? "bg-teal-600 text-white hover:bg-teal-700"
                                            : "border-gray-200 text-gray-700 hover:text-teal-600"
                                    }`}
                                >
                                    {category}
                                </Button>
                            ))}
                        </div>


                        <div className="flex items-center justify-center gap-2 mb-6">
                            <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-orange-600 rounded flex items-center justify-center">
                                <svg
                                    width="20"
                                    height="22"
                                    viewBox="0 0 20 22"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M2.00341 13.0026C1.81418 13.0032 1.62864 12.9502 1.46836 12.8496C1.30809 12.749 1.17964 12.605 1.09796 12.4343C1.01628 12.2636 0.984703 12.0732 1.00691 11.8853C1.02912 11.6973 1.10419 11.5196 1.22341 11.3726L11.1234 1.1726C11.1977 1.08689 11.2989 1.02896 11.4104 1.00834C11.5219 0.987714 11.6371 1.00562 11.7371 1.05911C11.8371 1.1126 11.916 1.1985 11.9607 1.30271C12.0055 1.40692 12.0135 1.52325 11.9834 1.6326L10.0634 7.6526C10.0068 7.80413 9.98778 7.96712 10.008 8.12761C10.0282 8.2881 10.0871 8.44129 10.1795 8.57403C10.2719 8.70678 10.3952 8.81512 10.5387 8.88976C10.6822 8.96441 10.8417 9.00313 11.0034 9.0026H18.0034C18.1926 9.00196 18.3782 9.05502 18.5385 9.15563C18.6987 9.25623 18.8272 9.40025 18.9089 9.57095C18.9905 9.74165 19.0221 9.93202 18.9999 10.1199C18.9777 10.3079 18.9026 10.4856 18.7834 10.6326L8.88341 20.8326C8.80915 20.9183 8.70795 20.9762 8.59643 20.9969C8.48491 21.0175 8.36969 20.9996 8.26968 20.9461C8.16967 20.8926 8.09083 20.8067 8.04607 20.7025C8.00132 20.5983 7.99333 20.482 8.02341 20.3726L9.94341 14.3526C10 14.2011 10.019 14.0381 9.99882 13.8776C9.9786 13.7171 9.91975 13.5639 9.82732 13.4312C9.73489 13.2984 9.61164 13.1901 9.46813 13.1154C9.32463 13.0408 9.16516 13.0021 9.00341 13.0026H2.00341Z"
                                        stroke="#fff"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <span className="text-sm font-medium text-gray-700">
        {t("catalog.trending")}
      </span>
                        </div>
                    </div>
                )}







                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {courses.map((course) => (
                        <div
                            key={course.id}
                            className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="relative h-48 bg-gradient-to-br from-primary/20 to-purple/20 ">
                                <div className="absolute top-4 right-4">
                                    <Badge variant="secondary" className="bg-white/90 backdrop-blur">
                                        {course.badge}
                                    </Badge>
                                </div>
                                <img className="h-full w-full object-cover" src={course.img}/>
                                <div className="absolute  flex items-center justify-center   bottom-0 left-1/2 transform-x-y-50">
                                    <Button size="sm" variant="secondary" className="gap-2" onClick={() => setSelectedCourse(course)}>
                                        <Play className="w-4 h-4" />
                                        {t("catalog.preview")}
                                    </Button>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{course.instructor.name}</p>

                                <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground mb-4">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 fill-orange text-orange" />
                                        <span className="font-medium text-foreground">{course.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Users className="w-4 h-4" />
                                        <span>{course.students.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        <span>{course.duration}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-bold">{course.price} {t("TND")} </span>
                                        <span className="text-sm text-muted-foreground line-through">
                      {course.originalPrice}{t("TND")}
                    </span>
                                    </div>
                                    <Button size="sm">{t("catalog.enrollNow")}</Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary" size="lg">
                        {t("catalog.loadMore")}
                    </Button>
                </div>
            </div>


            <CoursePreviewDialog
                course={selectedCourse}
                open={!!selectedCourse}
                onOpenChange={(open) => !open && setSelectedCourse(null)}
            />
        </section>
    );
};

export default CourseCatalog;
