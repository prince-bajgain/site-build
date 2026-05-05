import { AboutSection } from "./component/AboutSection";
import AwardsSection from "./component/AwardsSection";
import FacilitiesSection from "./component/FacilitiesSection";
import HeroSection from "./component/HeroSection";


export default function HomePage() {
    return (
        <div>
           <HeroSection/>
           <AboutSection/>
           <FacilitiesSection />
            <AwardsSection/>
        </div>
    );
}