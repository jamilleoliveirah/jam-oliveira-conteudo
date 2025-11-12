import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import gaadImage1 from "@/assets/gaad-1.png";
import gaadImage2 from "@/assets/gaad-2.png";
import gaadImage3 from "@/assets/gaad-3.png";
import gaadImage4 from "@/assets/gaad-4.png";
const GaadCampaign = () => {
  const results = [{
    value: "+3mil",
    label: "Visitantes na LP de conversão"
  }, {
    value: "+20mil",
    label: "Impressões alcançadas em Instagram, LinkedIn e YouTube"
  }, {
    value: "+R$36k",
    label: "Retorno de mídia espontânea em assessoria de imprensa"
  }];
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
                GAAD
              </h3>
              <div className="text-muted-foreground space-y-4 text-base leading-relaxed">
                <p>
                  O Dia Global de Conscientização sobre Acessibilidade (GAAD), é uma das principais datas da 
                  Hand Talk. Pela primeira vez, a data foi transformada em uma campanha integrada, 
                  transformando o dia em uma Semana GAAD, com foco em educação, engajamento e 
                  posicionamento de marca.
                </p>
                <p>
                  A ação trouxe conteúdos informativos e pílulas rápidas em reels para as redes sociais, 
                  conectando o público a dicas práticas de acessibilidade digital. No pilar B2B, a campanha 
                  ganhou força com o case da Casas Bahia, que evidenciou o impacto da acessibilidade nos 
                  negócios e reforçou o valor da Hand Talk como parceira estratégica.
                </p>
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
                        <iframe width="100%" height="100%" src="https://www.youtube.com/embed/3en3II0S0iM" title="Campanha GAAD - Hand Talk" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full"></iframe>
                      </div>
                    </div>
                  </CarouselItem>
                  
                  {/* Image Items */}
                  <CarouselItem>
                    <div className="flex justify-center items-center">
                      <img src={gaadImage1} alt="Campanha GAAD - O que é, o que é" className="rounded-2xl shadow-md-colored max-h-[420px] w-auto object-contain border-2 border-accent/30" />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="flex justify-center items-center">
                      <img src={gaadImage2} alt="Campanha GAAD - Casas Bahia + Hand Talk" className="rounded-2xl shadow-md-colored max-h-[420px] w-auto object-contain border-2 border-accent/30" />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="flex justify-center items-center">
                      <img src={gaadImage3} alt="Campanha GAAD - 3 dicas para tornar a comunicação mais acessível" className="rounded-2xl shadow-md-colored max-h-[420px] w-auto object-contain border-2 border-accent/30" />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="flex justify-center items-center">
                      <img src={gaadImage4} alt="Campanha GAAD - 1 bilhão de pessoas vivem com alguma deficiência" className="rounded-2xl shadow-md-colored max-h-[420px] w-auto object-contain border-2 border-accent/30" />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Principais entregas:</h3>
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Liderança da campanha.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Planejamento.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Definição da estratégia de comunicação e narrativa.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Roteirização e direcionamento do case Casas Bahia.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Alinhamento entre times de conteúdo, design e audiovisual.</span>
              </li>
            </ul>
          </div>

          {/* Results */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-6">Resultados:</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {results.map((result, index) => <div key={index} className="bg-accent/20 shadow-md-colored hover-lift p-6 rounded-2xl border-2 border-secondary hover:border-secondary/80 transition-all duration-300 relative overflow-hidden group hover:shadow-lime">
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