import HeroBanner from '../../components/home/HeroBanner';
import IntroSection from '../../components/home/IntroSection';
import WhyChooseUsSection from '../../components/home/WhyChooseUsSection';
import BrandsSection from '../../components/home/BrandsSection';
import {
  FeaturedSmartphonesSection,
  LatestArrivalsSection,
} from '../../components/home/ProductShowcaseSections';
import {
  CallToActionSection,
  AboutStoreSection,
  ContactVisitSection,
} from '../../components/home/BottomSections';

export default function Home() {
  return (
    <>
      {/* Section 2: Main Hero Banner */}
      <HeroBanner />

      {/* Section 3: Introduction to MK Mobile Gallery */}
      <IntroSection />

      {/* Section 4: Why Choose MK Mobile Gallery? */}
      <WhyChooseUsSection />

      {/* Section 5: Explore Smartphone Brands */}
      <BrandsSection />

      {/* Section 6: Featured Smartphones */}
      <FeaturedSmartphonesSection />

      {/* Section 7: Latest Arrivals */}
      <LatestArrivalsSection />

      {/* Section 8: Call To Action */}
      <CallToActionSection />

      {/* Section 9: About The Store */}
      <AboutStoreSection />

      {/* Section 10: Contact and Visit Us */}
      <ContactVisitSection />
    </>
  );
}
