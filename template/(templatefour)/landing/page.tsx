import { AboutSection } from "./component/AboutSection";
import AwardsSection from "./component/AwardsSection";
import BenifitsSection from "./component/BenifitsSection";
import ContactSection from "./component/ContactSection";
import FacilitiesSection from "./component/FacilitiesSection";
import GuestNoteSection from "./component/GuestNoteSection";
import HeroSection from "./component/HeroSection";
import {RoomsSection} from "./component/RoomSection";


export default function TempFourHomePage() {
    return (
        <div>
            <HeroSection />
            <AboutSection />
            <FacilitiesSection />
            <RoomsSection />
            <AwardsSection />
            <GuestNoteSection />
            <BenifitsSection />
            <ContactSection />
        </div>
    );
}