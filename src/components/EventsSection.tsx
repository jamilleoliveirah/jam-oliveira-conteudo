import { Check } from "lucide-react";
import { eventProjects } from "@/data/events";
import EventMedia from "@/components/EventMedia";
import { useContent } from "@/i18n/content";
import { useLang } from "@/i18n/lang";

const EventsSection = () => {
  const { lang } = useLang();
  const t = useContent();
  return (
    <>
      <div className="section-divider" />
      <section aria-labelledby="events-title" className="bg-background section-padding relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="events-title" className="text-3xl md:text-5xl font-bold mb-4 text-foreground">{t.events.title}</h2>
            <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
          </div>
          <div className="space-y-10 md:space-y-12">
            {eventProjects.map((project, index) => {
              const text = project.text[lang];
              return (
                <article key={project.id} aria-labelledby={`${project.id}-title`} className="relative overflow-hidden rounded-lg border border-accent/40 bg-card p-5 shadow-md-colored sm:p-8">
                  <span aria-hidden="true" className="pointer-events-none absolute -top-5 right-3 text-8xl font-bold leading-none text-accent/10">{String(index + 1).padStart(2, "0")}</span>
                  <div className="relative grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
                    <div className="min-w-0">
                      <span className="mb-3 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{text.label}</span>
                      <h3 id={`${project.id}-title`} className="text-xl lg:text-2xl font-bold text-card-foreground mb-4 leading-snug break-words">{text.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">{text.description}</p>
                      <h4 className="text-sm font-bold text-card-foreground mb-4">{t.events.responsibilitiesTitle}</h4>
                      <ul className="space-y-3 text-xs lg:text-sm text-muted-foreground leading-relaxed">
                        {text.responsibilities.map((responsibility) => <li key={responsibility} className="flex items-start gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full bg-secondary p-0.5 text-secondary-foreground" aria-hidden="true" /><span>{responsibility}</span></li>)}
                      </ul>
                    </div>
                    <EventMedia project={project} />
                  </div>
                  <div className="relative mt-8">
                    <h4 className="text-sm font-bold text-card-foreground mb-4">{text.resultsTitle}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {text.results.map((result) => <p key={result.text} className="rounded-md border border-secondary bg-accent/15 p-4 text-xs leading-relaxed text-muted-foreground"><strong className="block text-2xl font-bold text-card-foreground mb-1">{result.value}</strong>{result.text.slice(result.value.length).trimStart()}</p>)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default EventsSection;
