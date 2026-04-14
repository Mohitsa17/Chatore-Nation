import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import PlansSection from "@/components/PlansSection";
import FoodQualitySection from "@/components/FoodQualitySection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import EnquiryForm from "@/components/EnquiryForm";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      <StatsBar />
      <PlansSection />
      <FoodQualitySection />
      <GallerySection />
      <ReviewsSection />
      <EnquiryForm />
    </main>
  );
}
