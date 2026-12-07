import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import securityReferenciaImage from "@/assets/editorial-security-referencia.jpg";
import checklistImage from "@/assets/editorial-checklist.jpg";
import prediosImage from "@/assets/editorial-predios-comerciais.jpg";
import geracaoZImage from "@/assets/editorial-geracao-z.jpg";
import { useContent } from "@/i18n/content";

const EditorialSection = () => {
  const t = useContent();
  const editorials = [
    {
      image: securityReferenciaImage,
      url: "https://g1.globo.com/sp/presidente-prudente-regiao/especial-publicitario/security-seguranca-e-servicos/noticia/2022-09-30/security-referencia-em-seguranca-e-servicos-terceirizados.ghtml",
      item: t.editorials.items.securityReferencia,
    },
    {
      image: checklistImage,
      url: "https://g1.globo.com/sp/presidente-prudente-regiao/especial-publicitario/security-seguranca-e-servicos/noticia/2023-06-30/checklist-as-responsabilidades-de-uma-empresa-terceirizada.ghtml",
      item: t.editorials.items.checklist,
    },
    {
      image: prediosImage,
      url: "https://g1.globo.com/sp/presidente-prudente-regiao/especial-publicitario/security-seguranca-e-servicos/noticia/2023-07-28/servicos-para-predios-comerciais-conheca-os-mais-importantes.ghtml",
      item: t.editorials.items.predios,
    },
    {
      image: geracaoZImage,
      url: "https://tribunademinas.com.br/colunas/carreiras-e-geracoes/21-07-2023/autorrealizacao-e-realizacao-profissional-2-2-2-2-2.html",
      item: t.editorials.items.geracaoZ,
    },
  ];

  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-fade-in relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              {t.editorials.title}
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.editorials.subtitle}
            </p>
          </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {Array.from({
              length: Math.ceil(editorials.length / 2)
            }).map((_, slideIndex) => <CarouselItem key={slideIndex}>
                <div className="grid md:grid-cols-2 gap-8">
                  {editorials.slice(slideIndex * 2, slideIndex * 2 + 2).map((entry, index) => {
                  const content = <div className="bg-card rounded-2xl overflow-hidden shadow-md-colored hover-lift border-2 border-accent/30 hover:border-secondary h-full relative group hover:shadow-lime">
                        <div className="overflow-hidden relative">
                          <img src={entry.image} alt={entry.item.title} className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                            {entry.item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {entry.item.description}
                          </p>
                        </div>
                      </div>;
                  return entry.url ? <a key={index} href={entry.url} target="_blank" rel="noopener noreferrer" className="block group">
                        {content}
                      </a> : <div key={index}>
                        {content}
                      </div>;
                })}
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
export default EditorialSection;
