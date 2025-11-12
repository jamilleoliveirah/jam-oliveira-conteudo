import profilePhoto from "@/assets/jamile-profile.png";
const Hero = () => {
  return <section className="bg-accent text-foreground section-padding animate-fade-in relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6 relative inline-block">
          <div className="absolute inset-0 bg-secondary/20 rounded-full blur-2xl"></div>
          <img src={profilePhoto} alt="Jamile Oliveira - Estrategista de Conteúdo" className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto object-cover shadow-lg-colored border-4 border-secondary animate-scale-in relative" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-3 text-foreground">
          Jamile Oliveira
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 text-foreground/90">
          Estrategista de Conteúdo | Redatora & Social Media
        </p>
        <div className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto text-foreground/85 space-y-4">
          <p>
            Sou formada em Relações Públicas e encontrei vocação e propósito unindo 
            duas paixões, a escrita e o digital.
          </p>
          <p>
            Como Estrategista de Conteúdo, sou Redatora, Analista de SEO e 
            Social Media. Atuo com criatividade, boa escrita e aplicando as estratégias 
            certas para as diferentes plataformas, canais e formatos.
          </p>
          <p>
            Colaborei com projetos de empresas e marcas pessoais dos mais diversos 
            segmentos. Já transitei em algumas áreas da comunicação e nichos de 
            mercado, sendo uma profissional com alta capacidade de adaptação e 
            aprendizagem.
          </p>
        </div>
      </div>
    </section>;
};
export default Hero;