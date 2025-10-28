import Header from "@/components/includes/Header.tsx";
import Hero from "@/components/home/Hero.tsx";
import CourseCatalog from "@/components/home/CourseCatalog.tsx";
import WhyChooseUs from "@/components/home/WhyChooseUs.tsx";
import Stats from "@/components/home/Stats.tsx";
import Testimonials from "@/components/home/Testimonials.tsx";
import Footer from "@/components/includes/Footer.tsx";
import Navbar from "@/components/includes/nav.tsx";
import Filter from "@/components/profile/filter.tsx";
import CourseCardList from "@/components/profile/CourseCardList.tsx";
import {TitleSubtitle} from "@/components/ui/TitleSubtitleProps.tsx";
import {useTranslation} from "react-i18next";

const Profile = () => {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen">
            <Header/>
            <main>
                <div className="px-4 p-6 space-y-6">
                    <TitleSubtitle
                        title={t("myCourses.title")}
                        subtitle={t("myCourses.subtitle")}
                        className="mb-4"
                    />
                    <Filter/>
                    <CourseCardList/>
                    <TitleSubtitle
                        title={t("Discover new courses")}
                        subtitle={t("Expand your knowledge with new topics")}
                        className="mb-4"
                    />
                    <CourseCatalog profile={true}/>
                </div>
            </main>
            <Footer/>
        </div>
    );
};

export default Profile;
