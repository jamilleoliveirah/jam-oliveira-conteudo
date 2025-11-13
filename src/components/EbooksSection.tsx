import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";
import { FileText } from "lucide-react";

const EbooksSection = () => {
  const isMobile = useIsMobile();
  const ebooks = [{
    title: "Hand Talk",
    url: "https://drive.google.com/file/d/1nVRg4ulmHP4MTCqiJdRzSILHoUUMsizY/view?usp=drive_link",
    embedUrl: "https://drive.google.com/file/d/1nVRg4ulmHP4MTCqiJdRzSILHoUUMsizY/preview"
  }, {
    title: "Hand Talk",
    url: "https://drive.google.com/file/d/11ws9Y6XvCbSsjFfmWaGnwGwYQgV26hW2/view?usp=drive_link",
    embedUrl: "https://drive.google.com/file/d/11ws9Y6XvCbSsjFfmWaGnwGwYQgV26hW2/preview"
  }, {
    title: "Custom Culinary",
    url: "https://drive.google.com/file/d/1JOLfmgtECO4x8JkariEDhVbIb9K7lItU/view?usp=drive_link",
    embedUrl: "https://drive.google.com/file/d/1JOLfmgtECO4x8JkariEDhVbIb9K7lItU/preview"
  }, {
    title: "Despertar",
    url: "https://drive.google.com/file/d/1zBmrJjKVj3EZ-p2acOUTQmpg7VrQ3EW5/view?usp=drive_link",
    embedUrl: "https://drive.google.com/file/d/1zBmrJjKVj3EZ-p2acOUTQmpg7VrQ3EW5/preview"
  }, {
    title: "Agitel",
    url: "https://drive.google.com/file/d/1OpISVxan-aYuTws3hg4sFTJUIRZIeN7S/view?usp=drive_link",
    embedUrl: "https://drive.google.com/file/d/1OpISVxan-aYuTws3hg4sFTJUIRZIeN7S/preview"
  }];
  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-fade-in relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">E-books & Materiais Ricos</h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conteúdos exclusivos e materiais educativos em diversos formatos                    
            </p>
          </div>
        
        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {ebooks.map((ebook, index) => <CarouselItem key={index} className="md:basis-1/3">
                <div className="bg-card rounded-2xl overflow-hidden shadow-md-colored hover-lift border-2 border-accent/30 hover:border-secondary mx-2 h-full flex flex-col hover:shadow-lime">
                  <div className="aspect-[3/4] bg-muted flex-shrink-0">
                    {isMobile ? (
                      <a 
                        href={ebook.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full h-full flex flex-col items-center justify-center gap-4 hover:bg-muted/80 transition-colors"
                      >
                        <FileText size={64} className="text-muted-foreground" />
                        <span className="text-sm text-muted-foreground px-4 text-center">
                          Toque para visualizar o PDF
                        </span>
                      </a>
                    ) : (
                      <iframe src={ebook.embedUrl} className="w-full h-full" allow="autoplay" title={ebook.title} />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-semibold mb-4 text-foreground">
                      {ebook.title}
                    </h3>
                    <a href={ebook.url} target="_blank" rel="noopener noreferrer" className="inline-block bg-secondary px-5 py-2.5 rounded-full hover:shadow-lime shadow-sm-colored transition-all duration-300 text-sm font-medium mt-auto hover:scale-105" style={{ color: '#A6A3DA' }}>
                      Visualizar PDF
                    </a>
                  </div>
                </div>
              </CarouselItem>)}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
    </>;
};
export default EbooksSection;