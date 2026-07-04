import HeroSection from "./component/HeroSection"
import AboutSection from "./component/AboutSection"
import FacilitiesSection from "./component/FacilitesSection"
import RoomSection from "./component/RoomSection"
import AwardsSection from "./component/AwardsSection"
import BenefitsSection from "./component/BenifitsSection"
import ContactSection from "./component/ContactSection"
import GuestReviewsSection from "./component/ReviewsSection"


const TemplateOneHome = () => {
  return (
   <>
   <HeroSection/>
   <AboutSection/>
   <FacilitiesSection/>
   <RoomSection/>
   <GuestReviewsSection/>
   <AwardsSection/>
   <BenefitsSection/>
   {/* <ContactSection/> */}
   </>
  )
}

export default TemplateOneHome