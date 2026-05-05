import { AboutSection } from "./component/AboutSection";
import FacilitiesSection from "./component/FacilitiesSection";
import HeroSection from "./component/HeroSection";


export default function HomePage() {
    return (
        <div>
           <HeroSection/>
           <AboutSection/>
           <FacilitiesSection />
        </div>
    );
}