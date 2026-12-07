import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import gaadImage1 from "@/assets/gaad-1.png";
import gaadImage2 from "@/assets/gaad-2.png";
import gaadImage3 from "@/assets/gaad-3.png";
import gaadImage4 from "@/assets/gaad-4.png";
import CheckIcon from "@/components/CheckIcon";
import { useContent } from "@/i18n/content";

const GaadCampaign = () => {
  const t = useContent();
  const gaadImages = [gaadImage1, gaadImage2, gaadImage3, gaadImage4];

  return (
    <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-slide-up pt-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          {/* Text and Gallery side by side */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                {t.gaad.name}
              </h3>
              <div className="text-muted-foreground space-y-4 text-base leading-relaxed">
                {t.gaad.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Carousel */}
            <div>
              <Carousel className="w-full">
                <CarouselContent>
                  {/* Video Item */}
                  <CarouselItem>
                    <div className="flex justify-center items-center h-full">
                      <div className="aspect-video w-full max-w-full rounded-2xl overflow-hidden shadow-md-colored border-2 border-accent/30 hover:border-secondary hover:shadow-lime">
                        <iframe width="100%" height="100%" src="https://www.youtube.com/embed/3en3II0S0iM" title={t.gaad.videoTitle} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full"></iframe>
                      </div>
                    </div>
                  </CarouselItem>
                  
                  {/* Image Items */}
                  {gaadImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="flex justify-center items-center">
                        <img src={image} alt={t.gaad.imageAlts[index]} className="rounded-2xl shadow-md-colored max-h-[420px] w-auto object-contain border-2 border-accent/30" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">{t.gaad.deliverablesTitle}</h3>
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              {t.gaad.deliverables.map((deliverable, index) => (
                <li key={index} className="flex items-start">
                  <CheckIcon className="mr-2" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Results */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-6">{t.gaad.resultsTitle}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {t.gaad.results.map((result, index) => <div key={index} className="bg-accent/20 shadow-md-colored hover-lift p-6 rounded-2xl border-2 border-secondary hover:border-secondary/80 transition-all duration-300 relative overflow-hidden group hover:shadow-lime">
                  <div className="text-3xl font-bold text-foreground mb-2 relative">
                    {result.value}
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug relative">
                    {result.label}
                  </p>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};
export default GaadCampaign;
