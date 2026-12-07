import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import hugoMayaImage from "@/assets/blog-hugo-maya-new.jpg";
import handTalkImage from "@/assets/blog-hand-talk-new.jpg";
import whatsappBusinessImage from "@/assets/blog-whatsapp-business.jpg";
import customerCentricImage from "@/assets/blog-customer-centric.jpg";
import fiveGVoipImage from "@/assets/blog-5g-voip.jpg";
import aiTelephonyImage from "@/assets/blog-ai-telephony.jpg";
import schoolSecurityImage from "@/assets/blog-school-security.jpg";
import digitalSecurityImage from "@/assets/blog-digital-security.jpg";
import securityProfessionalImage from "@/assets/blog-security-professional.jpg";
import regulatedSecurityImage from "@/assets/blog-regulated-security.jpg";
import securityCareerImage from "@/assets/blog-security-career.jpg";
import checkupExamsImage from "@/assets/blog-checkup-exams.jpg";
import alcoholExamsImage from "@/assets/blog-alcohol-exams.jpg";
import lawallLabImage from "@/assets/blog-lawall-lab.jpg";
import perishableProductsImage from "@/assets/blog-perishable-products.jpg";
import deliveryPackagingImage from "@/assets/blog-delivery-packaging.jpg";
import winterGourmetImage from "@/assets/blog-winter-gourmet.jpg";
import { useContent } from "@/i18n/content";

const BlogSection = () => {
  const t = useContent();
  const blogPosts = [
    {
      image: hugoMayaImage,
      url: "https://www.handtalk.me/br/blog/como-surgiram-hugo-e-maya/",
      post: t.blog.posts.hugoMaya,
    },
    {
      image: handTalkImage,
      url: "https://www.handtalk.me/br/blog/como-usar-o-hand-talk-app-tradutor-de-linguas-de-sinais/",
      post: t.blog.posts.handTalkApp,
    },
    {
      image: whatsappBusinessImage,
      url: "https://agitel.com.br/por-que-usar-o-whatsapp-business-na-minha-empresa/",
      post: t.blog.posts.whatsappBusiness,
    },
    {
      image: customerCentricImage,
      url: "https://agitel.com.br/customer-centric-a-cultura-do-cliente-no-centro-da-estrategia/",
      post: t.blog.posts.customerCentric,
    },
    {
      image: fiveGVoipImage,
      url: "https://agitel.com.br/5g-e-telefonia-voip/",
      post: t.blog.posts.fiveGVoip,
    },
    {
      image: schoolSecurityImage,
      url: "https://www.sousecurity.com.br/blog/seguran%C3%A7a-nas-escolas-solu%C3%A7%C3%B5es-que-podem-ser-adotadas-para-reduzir-riscos",
      post: t.blog.posts.schoolSecurity,
    },
    {
      image: digitalSecurityImage,
      url: "https://www.sousecurity.com.br/blog/a-transforma%C3%A7%C3%A3o-digital-na-security",
      post: t.blog.posts.digitalSecurity,
    },
    {
      image: securityProfessionalImage,
      url: "https://www.sousecurity.com.br/blog/quais-os-limites-de-atua%C3%A7%C3%A3o-de-um-profissional-de-seguran%C3%A7a-privada",
      post: t.blog.posts.securityProfessional,
    },
    {
      image: regulatedSecurityImage,
      url: "https://www.sousecurity.com.br/blog/consequ%C3%AAncias-de-n%C3%A3o-investir-em-empresas-de-seguran%C3%A7a-regularizadas",
      post: t.blog.posts.regulatedSecurity,
    },
    {
      image: securityCareerImage,
      url: "https://www.sousecurity.com.br/blog/como-conquistar-uma-vaga-de-vigilante-em-2023",
      post: t.blog.posts.securityCareer,
    },
    {
      image: checkupExamsImage,
      url: "https://www.lawall.com.br/exames-laboratoriais-necessarios-para-um-check-up-completo/",
      post: t.blog.posts.checkupExams,
    },
    {
      image: alcoholExamsImage,
      url: "https://www.lawall.com.br/exames-laboratoriais-como-o-alcool-interfere-nos-resultados/",
      post: t.blog.posts.alcoholExams,
    },
    {
      image: lawallLabImage,
      url: "https://www.lawall.com.br/laboratorio-em-juiz-de-fora-conte-com-a-estrutura-do-lawall/",
      post: t.blog.posts.lawallLab,
    },
    {
      image: perishableProductsImage,
      url: "https://blog.customculinary.store/produtos-pereciveis-em-restaurantes-riscos-e-cuidados/",
      post: t.blog.posts.perishableProducts,
    },
    {
      image: deliveryPackagingImage,
      url: "https://blog.customculinary.store/melhores-praticas-de-embalagens-para-delivery/",
      post: t.blog.posts.deliveryPackaging,
    },
    {
      image: winterGourmetImage,
      url: "https://blog.customculinary.store/inverno-gourmet-estrategias-para-encantar-clientes-mesmo-no-frio/",
      post: t.blog.posts.winterGourmet,
    },
    {
      image: aiTelephonyImage,
      url: "https://voxfree.com.br/2023-07-31/impactos-da-inteligencia-artificial-na-telefonia-empresarial/",
      post: t.blog.posts.aiTelephony,
    },
  ];

  return <>
      <div className="section-divider"></div>
      <section className="bg-background section-padding animate-slide-up relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              {t.blog.title}
            </h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto mb-4 rounded-full"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.blog.subtitle}
            </p>
          </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {Array.from({
              length: Math.ceil(blogPosts.length / 6)
            }).map((_, slideIndex) => <CarouselItem key={slideIndex}>
                <div className="grid md:grid-cols-3 gap-8">
                  {blogPosts.slice(slideIndex * 6, slideIndex * 6 + 6).map((post, index) => <a key={index} href={post.url} target="_blank" rel="noopener noreferrer" className="group cursor-pointer block h-full">
                      <article className="h-full bg-card rounded-2xl overflow-hidden shadow-md-colored hover-lift border-2 border-accent/30 hover:border-secondary relative hover:shadow-lime">
                        <div className="overflow-hidden relative">
                          <img src={post.image} alt={post.post.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="p-5">
                          <span className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full bg-secondary mb-3 shadow-sm" style={{ color: '#A6A3DA' }}>
                            {post.post.category}
                          </span>
                          <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                            {post.post.title}
                          </h3>
                        </div>
                      </article>
                    </a>)}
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
export default BlogSection;
