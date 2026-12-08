import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { creativeCampaigns, type CreativeCampaign } from "@/data/campaigns";
import { useContent } from "@/i18n/content";
import { getEventVideoSource } from "@/lib/event-video";

function CampaignGallery({ campaign }: { campaign: CreativeCampaign }) {
  const t = useContent();
  const text = t.campaigns[campaign.id];
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCurrent(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi} aria-label={text.name} opts={{
      align: "start",
      slidesToScroll: 1,
      breakpoints: { "(min-width: 1024px)": { slidesToScroll: campaign.desktopGroupSize } },
    }} className="min-w-0">
      <CarouselContent className="-ml-6">
        {campaign.videos.map((url, index) => {
          const source = getEventVideoSource(url);
          if (!source) return null;
          return (
            <CarouselItem key={url} className="pl-6 lg:basis-1/3">
              <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-accent/50 bg-card shadow-sm-colored">
                <div className="aspect-[9/16] w-full">
                  <iframe src={source.url} title={`${text.name} — ${t.campaigns.videoLabel} ${index + 1}`}
                    loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen className="h-full w-full border-0" />
                </div>
                <Button variant="link" asChild className="h-12 w-full gap-2 border-t border-accent/25 text-sm text-primary">
                  <a href={url} target="_blank" rel="noopener noreferrer">{t.events.viewOnInstagram}<ExternalLink className="h-4 w-4" /></a>
                </Button>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button variant="ghost" size="icon" aria-label={t.campaigns.previousGroup} disabled={current === 0} onClick={() => api?.scrollPrev()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            {Array.from({ length: count }, (_, index) => (
              <Button key={index} variant="ghost" aria-label={`${t.campaigns.goToGroup} ${index + 1}`}
                aria-current={index === current ? "page" : undefined} onClick={() => api?.scrollTo(index)} className="h-10 w-10 p-2">
                <span aria-hidden="true" className={`h-1.5 w-full rounded-full ${index === current ? "bg-primary" : "bg-accent/50"}`} />
              </Button>
            ))}
          </div>
          <Button variant="ghost" size="icon" aria-label={t.campaigns.nextGroup} disabled={current === count - 1} onClick={() => api?.scrollNext()}>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      )}
    </Carousel>
  );
}

export default function CreativeCampaigns() {
  const t = useContent();
  return <>
    {creativeCampaigns.map((campaign) => {
      const text = t.campaigns[campaign.id];
      return <section key={campaign.id} id={`campaign-${campaign.id}`} aria-labelledby={`title-${campaign.id}`} className="bg-background px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8 border-t border-accent/50 pt-8">
            <div className="mb-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-1 w-12 bg-secondary" />
              <span className="text-sm font-semibold text-muted-foreground">{campaign.year}</span>
            </div>
            <h3 id={`title-${campaign.id}`} className="max-w-4xl text-2xl font-bold leading-tight text-primary md:text-3xl">{text.name}</h3>
            <p className="mt-5 max-w-5xl text-base leading-relaxed text-muted-foreground">{text.description}</p>
          </header>
          <div className={`mb-10 border-l-4 border-secondary px-5 py-8 sm:px-8 ${campaign.id === "september" ? "bg-accent/20" : "bg-secondary/20"}`}>
            <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t.campaigns.conceptLabel}</p>
            <blockquote className="max-w-4xl text-3xl font-bold leading-tight text-primary md:text-5xl">“{text.concept}”</blockquote>
            {text.themes.length > 0 && <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary">
              {text.themes.map((theme) => <li key={theme} className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />{theme}</li>)}
            </ul>}
          </div>
          <CampaignGallery campaign={campaign} />
        </div>
      </section>;
    })}
  </>;
}