import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/i18n/content";

const Footer = () => {
  const t = useContent();
  return <footer className="bg-accent text-foreground section-padding animate-fade-in relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-80 h-80 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6">
          <div className="inline-block p-4 bg-secondary rounded-2xl shadow-lime">
            <Linkedin className="w-12 h-12 mx-auto text-foreground" />
          </div>
        </div>
        
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
          {t.footer.ctaTitle}
        </h3>
        
        <p className="text-lg mb-8 text-foreground/85 max-w-2xl mx-auto">
          {t.footer.ctaText}
        </p>
        
        <Button variant="secondary" size="lg" asChild className="shadow-lime hover:shadow-lg transition-all duration-300 font-semibold px-8 py-6 hover:scale-105">
          <a href="https://www.linkedin.com/in/jamoliveira/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
            <Linkedin className="w-5 h-5" />
            {t.footer.linkedinButton}
          </a>
        </Button>
        
        <div className="mt-12 pt-8 border-t border-foreground/20">
          <p className="text-sm text-foreground/70">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;
