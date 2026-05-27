import AboutSection from "./component/AboutSection";
import AwardsSection from "./component/AwardsSection";
import BenefitsSection from "./component/BenifitsSection";
import ContactSection from "./component/ContactSection";
import FacilitesSection from "./component/FacilitesSection";
import GuestSection from "./component/GuestSection";
import HeroSection from "./component/HeroSection";
import RoomSection from "./component/RoomSection";

export default function TempTwoHomePage() {
    return (
        <div>
            <HeroSection />
            <AboutSection />
            <FacilitesSection />
            <RoomSection />
            <AwardsSection />
            <GuestSection />
            <BenefitsSection />
            <ContactSection />
        </div>
    )
}