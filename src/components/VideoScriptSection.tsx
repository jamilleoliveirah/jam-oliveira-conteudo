import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
const VideoScriptSection = () => {
  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-fade-in relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Roteirização de Projeto Audiovisual
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Desenvolvimento de roteiros criativos para vídeos institucionais, educacionais e publicitários
























































            </p>
          </div>
        
        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            <CarouselItem className="md:basis-1/2">
              <div className="aspect-video px-2">
                <iframe src="https://www.youtube.com/embed/GEZwi-9dRak" title="Vídeo 1" className="w-full h-full rounded-2xl shadow-md-colored border-2 border-accent/30 hover:border-secondary hover:shadow-lime" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </CarouselItem>
            <CarouselItem className="md:basis-1/2">
              <div className="aspect-video px-2">
                <iframe src="https://www.youtube.com/embed/X16lPqlTbo4" title="Vídeo 2" className="w-full h-full rounded-2xl shadow-md-colored border-2 border-accent/30 hover:border-secondary hover:shadow-lime" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </CarouselItem>
            <CarouselItem className="md:basis-1/2">
              <div className="aspect-video px-2">
                <iframe src="https://www.youtube.com/embed/TSO4EOfNBdY" title="Vídeo 3" className="w-full h-full rounded-2xl shadow-md-colored border-2 border-accent/30 hover:border-secondary hover:shadow-lime" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </CarouselItem>
            <CarouselItem className="md:basis-1/2">
              <div className="aspect-video px-2">
                <iframe src="https://www.youtube.com/embed/vk8dCToQgWE" title="Vídeo 4" className="w-full h-full rounded-2xl shadow-md-colored border-2 border-accent/30 hover:border-secondary hover:shadow-lime" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </section>
    </>;
};
export default VideoScriptSection;