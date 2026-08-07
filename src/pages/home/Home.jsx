import HeroSection from "../../components/home/HeroSection";
import SearchSection from "../../components/home/SearchSection";
import CategoriesSection from "../../components/home/CategoriesSection";
import FeaturedProductsSection from "../../components/home/FeaturedProductsSection";
import AIRecommendationSection from "../../components/home/AIRecommendationSection";
import BrandPartnersSection from "../../components/home/BrandPartnersSection";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import TestimonialsSection from "../../components/home/TestimonialsSection";
import NewsletterSection from "../../components/home/NewsletterSection";
import FooterSection from "../../components/home/FooterSection";

function Home() {
  return (
    <>
      <HeroSection />
           <SearchSection />
            <CategoriesSection />
            <FeaturedProductsSection />
            <AIRecommendationSection />
            <BrandPartnersSection />
            <WhyChooseUsSection />
            <TestimonialsSection />
            <NewsletterSection />
            <FooterSection />
    </>
  );
}

export default Home;