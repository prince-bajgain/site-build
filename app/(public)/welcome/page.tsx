import AboutSection from './components/AboutSection'
import AwardsSection from './components/AwardsSection'
import BenefitsSection from './components/BenifitsSection'
import FacilitiesSection from './components/FacilitiesSection'
import HeroSection from './components/HeroSection'
import GuestReviewsSection from './components/ReviewSection'
import RoomSection from './components/RoomSection'


const Welcome = () => {
  return (
   <>
   <HeroSection/>
   <AboutSection/>
   <FacilitiesSection/>
   <RoomSection/>
   <AwardsSection/>
   <GuestReviewsSection/>
   <BenefitsSection/>
   </>
  )
}

export default Welcome