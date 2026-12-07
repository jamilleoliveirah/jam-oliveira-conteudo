import { Button } from "@/components/ui/button";
import htAcademyImage from "@/assets/ht-academy.png";
import CheckIcon from "@/components/CheckIcon";
import { useContent } from "@/i18n/content";

const ProjectsSection = () => {
  const t = useContent();

  return (
    <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-slide-up relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              {t.projects.title}
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
          </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Image Section with Computer Mockup */}
          <div className="w-full flex items-center justify-center">
            <div className="relative w-full max-w-[500px]">
              {/* Realistic Laptop Mockup */}
              <div className="relative">
                {/* Screen */}
                <div className="bg-neutral-800 rounded-t-lg p-3 shadow-2xl">
                  <div className="bg-neutral-900 rounded-sm overflow-hidden border border-neutral-700">
                    <img
                      src={htAcademyImage}
                      alt={t.projects.imageAlt}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
                {/* Base/Keyboard */}
                <div className="relative">
                  <div className="h-3 bg-gradient-to-b from-neutral-700 to-neutral-600 rounded-b-lg shadow-lg"></div>
                  <div className="mx-auto w-48 h-1.5 bg-neutral-500/50 rounded-b-xl"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                {t.projects.name}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.projects.description}
              </p>
            </div>
            
            <ul className="space-y-2 text-sm text-muted-foreground">
              {t.projects.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start">
                  <CheckIcon className="mr-2" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Results Grid */}
        <div className="mt-12">
          <h4 className="text-xl font-bold text-primary mb-6">{t.projects.resultsTitle}</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {t.projects.results.map((result, index) => (
              <div 
                key={index}
                className="bg-accent/20 shadow-md-colored hover-lift p-6 rounded-2xl border-2 border-secondary hover:border-secondary/80 transition-all duration-300 relative overflow-hidden group hover:shadow-lime"
              >
                <div className="text-2xl lg:text-3xl font-bold text-foreground mb-2 relative">
                  {result.value}
                </div>
                <p className="text-xs lg:text-sm text-muted-foreground leading-snug relative">
                  {result.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default ProjectsSection;
