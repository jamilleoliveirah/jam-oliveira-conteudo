import { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Image, Maximize2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { EventProject } from "@/data/events";
import { getEventVideoSource } from "@/lib/event-video";
import { useContent } from "@/i18n/content";
import { useLang } from "@/i18n/lang";

const EventMedia = ({ project }: { project: EventProject }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const { lang } = useLang();
  const t = useContent();
  const text = project.text[lang];
  const activeImage = selected === null ? undefined : project.images[selected];
  const hasMedia = project.images.length > 0 || project.videos.length > 0;

  return (
    <div className="min-w-0 rounded-lg border border-accent/50 bg-accent/15 p-4 shadow-sm-colored">
      <div aria-hidden="true" className="mb-4 flex justify-end"><span className="h-0.5 w-10 bg-secondary" /></div>
      {!hasMedia && (
        <div className="rounded-lg border-2 border-accent/30 overflow-hidden">
          <div className="aspect-[4/3] bg-accent/15 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <div className="flex items-center gap-4 text-primary/60" aria-hidden="true">
              <Image className="h-9 w-9" strokeWidth={1.25} />
              <span className="h-8 w-px bg-primary/20" />
              <Play className="h-9 w-9" strokeWidth={1.25} />
            </div>
            <p className="text-xl font-semibold text-primary">{text.mediaTitle}</p>
            <span className="text-sm text-muted-foreground">{t.events.comingSoon}</span>
          </div>
          <ul className="divide-y divide-accent/25 px-5 bg-background">
            {text.mediaCategories.map((category) => <li key={category} className="py-4 text-sm leading-relaxed text-muted-foreground">{category}</li>)}
          </ul>
        </div>
      )}

      {hasMedia && <Carousel className="w-full min-w-0 px-3" opts={{ align: "start" }}>
        <CarouselContent>
        {project.videos.map((video) => {
        const source = getEventVideoSource(video.url);
        if (!source) return null;
        return <CarouselItem key={video.url}><figure className="space-y-2">
          <div className="h-[440px] overflow-hidden rounded-md border border-secondary bg-card">
            {source.type === "video" ? <video controls preload="metadata" src={source.url} aria-label={video.title[lang]} className="h-full w-full object-contain" /> :
              <iframe src={source.url} title={video.title[lang]} className="w-full h-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
          </div>
          {source.type === "instagram" && <Button variant="link" asChild className="h-8 w-full px-0 text-xs"><a href={video.url} target="_blank" rel="noopener noreferrer">{t.events.viewOnInstagram}<ExternalLink className="ml-2 h-4 w-4" /></a></Button>}
        </figure></CarouselItem>;
      })}
          {project.images.map((image, index) => <CarouselItem key={image.url}><figure className="space-y-2">
            <Button variant="ghost" aria-label={`${t.events.enlarge}: ${image.alt[lang]}`} onClick={() => setSelected(index)} className="group relative h-[440px] w-full overflow-hidden rounded-md border border-secondary bg-card p-0">
              <img src={image.url} alt={image.alt[lang]} loading="lazy" className="h-full w-full object-contain" />
              <span className="absolute bottom-3 right-3 rounded-md bg-background p-2 text-primary shadow-sm-colored"><Maximize2 className="h-4 w-4" /></span>
            </Button>
            <figcaption className="min-h-10 text-center text-xs text-muted-foreground">{image.alt[lang]}</figcaption>
          </figure></CarouselItem>)}
        </CarouselContent>
        <CarouselPrevious className="-left-2 top-[220px] h-7 w-7 border bg-card" aria-label={`${t.events.previousPost} — ${text.mediaTitle}`} />
        <CarouselNext className="-right-2 top-[220px] h-7 w-7 border bg-card" aria-label={`${t.events.nextPost} — ${text.mediaTitle}`} />
      </Carousel>}

      {project.links.length > 0 && <div className="flex flex-col items-start gap-2">
        {project.links.map((link) => <Button key={link.url} variant="link" asChild className="h-auto whitespace-normal px-0 text-left"><a href={link.url} target="_blank" rel="noopener noreferrer">{link.label[lang]}<ExternalLink className="ml-2 h-4 w-4 shrink-0" /></a></Button>)}
      </div>}

      <Dialog open={!!activeImage} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="w-[94vw] max-w-5xl max-h-[92dvh] overflow-auto rounded-lg p-4 pt-12" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{activeImage?.alt[lang] || text.mediaTitle}</DialogTitle>
          {activeImage && <>
            <img src={activeImage.url} alt={activeImage.alt[lang]} className="mx-auto h-auto w-full" />
            <div className="flex items-center justify-between gap-3">
              <Button variant="outline" size="icon" aria-label={t.events.previousImage} disabled={selected === 0} onClick={() => setSelected((index) => index === null ? null : Math.max(0, index - 1))}><ArrowLeft className="h-4 w-4" /></Button>
              <p className="text-sm text-center text-muted-foreground">{activeImage.alt[lang]}<span className="block mt-1">{(selected ?? 0) + 1} / {project.images.length}</span></p>
              <Button variant="outline" size="icon" aria-label={t.events.nextImage} disabled={selected === project.images.length - 1} onClick={() => setSelected((index) => index === null ? null : Math.min(project.images.length - 1, index + 1))}><ArrowRight className="h-4 w-4" /></Button>
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EventMedia;
