import Header from "@/components/includes/Header.tsx";
import Hero from "@/components/home/Hero.tsx";
import CourseCatalog from "@/components/home/CourseCatalog.tsx";
import WhyChooseUs from "@/components/home/WhyChooseUs.tsx";
import Stats from "@/components/home/Stats.tsx";
import Testimonials from "@/components/home/Testimonials.tsx";
import Footer from "@/components/includes/Footer.tsx";
import Navbar from "@/components/includes/nav.tsx";
import HeaderSpace from "@/components/my-space/header-space.tsx";
import LearningProgress from "@/components/my-space/LearningProgress.tsx";
import Achievements from "@/components/my-space/Achievements.tsx";
import RightSidebar from "@/components/my-space/RightSidebar.tsx";
import QuickActions from "@/components/my-space/QuickActions.tsx";
import StreakCard from "@/components/my-space/StreakCard.tsx";
import HeaderInstructorSpace from "@/components/my-instructor-space/HeaderIntsrcutorSpace.tsx";
import StatsInstructor from "@/components/my-instructor-space/Stats.tsx";
import CourseTab from "@/components/my-instructor-space/CourseTab.tsx";
import CourseSection from "@/components/my-instructor-space/CourseSection.tsx";

const MySpaceInstructor = () => {
    return (
        <div className="min-h-screen">
            <Header/>
            <main>
                <Navbar/>
                <div className="px-4 p-6 space-y-6">
                    <HeaderInstructorSpace/>
                    <StatsInstructor/>
                    <CourseSection/>
                </div>
            </main>
            <Footer/>
        </div>
    );
};

export default MySpaceInstructor;
