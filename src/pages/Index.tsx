import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import GaadCampaign from "@/components/GaadCampaign";
import BlogSection from "@/components/BlogSection";
import EditorialSection from "@/components/EditorialSection";
import EmailMarketingSection from "@/components/EmailMarketingSection";
import VideoScriptSection from "@/components/VideoScriptSection";
import EbooksSection from "@/components/EbooksSection";
import SocialMediaSection from "@/components/SocialMediaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProjectsSection />
      <GaadCampaign />
      <BlogSection />
      <EditorialSection />
      <EmailMarketingSection />
      <VideoScriptSection />
      <EbooksSection />
      <SocialMediaSection />
      <Footer />
    </div>
  );
};

export default Index;
