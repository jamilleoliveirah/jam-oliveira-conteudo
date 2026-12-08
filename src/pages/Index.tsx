import Navbar from "@/components/Navbar";
import { LangProvider } from "@/i18n/lang";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import GaadCampaign from "@/components/GaadCampaign";
import CreativeCampaigns from "@/components/CreativeCampaigns";
import BlogSection from "@/components/BlogSection";
import EditorialSection from "@/components/EditorialSection";
import EmailMarketingSection from "@/components/EmailMarketingSection";
import EventsSection from "@/components/EventsSection";
import VideoScriptSection from "@/components/VideoScriptSection";
import EbooksSection from "@/components/EbooksSection";
import SocialMediaSection from "@/components/SocialMediaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <LangProvider>
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Hero />
        <div id="projetos">
          <ProjectsSection />
          <GaadCampaign />
          <CreativeCampaigns />
        </div>
        <div id="blog">
          <BlogSection />
        </div>
        <div id="editoriais">
          <EditorialSection />
        </div>
        <div id="email-marketing">
          <EmailMarketingSection />
        </div>
        <div id="eventos">
          <EventsSection />
        </div>
        <div id="video-script">
          <VideoScriptSection />
        </div>
        <div id="ebooks">
          <EbooksSection />
        </div>
        <div id="redes-sociais">
          <SocialMediaSection />
        </div>
        <Footer />
      </div>
    </div>
    </LangProvider>
  );
};

export default Index;
