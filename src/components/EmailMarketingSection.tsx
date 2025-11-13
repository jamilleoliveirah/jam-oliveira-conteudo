import { useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import email1 from "@/assets/email-1.jpg";
import email2 from "@/assets/email-2.jpg";
import email3 from "@/assets/email-3.jpg";
import email4 from "@/assets/email-4.jpg";
import email5 from "@/assets/email-5.jpg";
import email6 from "@/assets/email-6.jpg";
const EmailMarketingSection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const emails = [{
    src: email1,
    alt: "E-mail Marketing - Campanha 1"
  }, {
    src: email2,
    alt: "E-mail Marketing - Campanha 2"
  }, {
    src: email3,
    alt: "E-mail Marketing - Campanha 3"
  }, {
    src: email4,
    alt: "E-mail Marketing - Campanha 4"
  }, {
    src: email5,
    alt: "E-mail Marketing - Campanha 5"
  }, {
    src: email6,
    alt: "E-mail Marketing - Campanha 6"
  }];
  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-fade-in relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              E-mail Marketing
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Campanhas estratégicas de e-mail e fluxos de comunicação e foco em conversão
            </p>
          </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {emails.map((email, index) => <CarouselItem key={index}>
                <div className="flex justify-center items-center p-4">
                  <img src={email.src} alt={email.alt} className="max-h-[600px] w-auto object-contain rounded-2xl shadow-md-colored cursor-pointer hover-scale border-2 border-accent/30 hover:border-secondary hover:shadow-lime" onClick={() => setSelectedImage(email.src)} />
                </div>
              </CarouselItem>)}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>

        {/* Image Modal */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-auto">
            {selectedImage && <div className="w-full h-full flex items-start justify-center p-4">
                <img src={selectedImage} alt="Imagem ampliada" className="w-auto h-auto max-w-none" />
              </div>}
          </DialogContent>
        </Dialog>
      </div>
    </section>
    </>;
};
export default EmailMarketingSection;