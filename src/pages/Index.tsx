import Header from "@/components/includes/Header.tsx";
import Hero from "@/components/home/Hero.tsx";
import CourseCatalog from "@/components/home/CourseCatalog.tsx";
import WhyChooseUs from "@/components/home/WhyChooseUs.tsx";
import Stats from "@/components/home/Stats.tsx";
import Testimonials from "@/components/home/Testimonials.tsx";
import Footer from "@/components/includes/Footer.tsx";
import Navbar from "@/components/includes/nav.tsx";

const Index = () => {
    return (
        <div className="min-h-screen">
            <Header/>
            <main>
                <Navbar/>
                <Hero/>
                <CourseCatalog profile={false}/>
                <WhyChooseUs/>
                <Stats/>
                <Testimonials/>
            </main>
            <Footer/>
        </div>
    );
};

export default Index;
