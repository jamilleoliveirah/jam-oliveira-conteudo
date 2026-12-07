import { useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import socialDermacenter from "@/assets/social-dermacenter.jpg";
import socialGeracaoLarch from "@/assets/social-geracao-larch.jpg";
import socialLindomarDelgado from "@/assets/social-lindomar-delgado.jpg";
import socialUnicsum from "@/assets/social-unicsum.jpg";
import socialLuizViana from "@/assets/social-luiz-viana.jpg";
import socialCartorio from "@/assets/social-cartorio.jpg";
import { useContent } from "@/i18n/content";

const SocialMediaSection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const t = useContent();
  const posts = [{
    image: socialDermacenter,
    description: t.social.labels.dermacenter
  }, {
    image: socialGeracaoLarch,
    description: t.social.labels.geracaoLarch
  }, {
    image: socialLindomarDelgado,
    description: t.social.labels.lindomarDelgado
  }, {
    image: socialUnicsum,
    description: t.social.labels.unicsum
  }, {
    image: socialLuizViana,
    description: t.social.labels.luizViana
  }, {
    image: socialCartorio,
    description: t.social.labels.cartorio
  }];

  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-slide-up relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              {t.social.title}
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.social.subtitle}
            </p>
          </div>
        
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {posts.map((post, index) => <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-2">
                  <div className="group cursor-pointer overflow-hidden rounded-2xl shadow-md-colored hover-lift border-2 border-accent/30 hover:border-secondary hover:shadow-lime" onClick={() => setSelectedImage(post.image)}>
                    <div className="overflow-hidden relative">
                      <img src={post.image} alt={post.description} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-4 bg-accent/20">
                      <p className="text-sm text-center text-foreground font-medium">
                        {post.description}
                      </p>
                    </div>
                  </div>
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
                <img src={selectedImage} alt={t.common.enlargedAlt} className="w-auto h-auto max-w-none" />
              </div>}
          </DialogContent>
        </Dialog>
      </div>
    </section>
    </>;
};
export default SocialMediaSection;
