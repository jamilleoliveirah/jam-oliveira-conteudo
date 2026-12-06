import { Check } from "lucide-react";
import { eventProjects } from "@/data/events";
import EventMedia from "@/components/EventMedia";

const EventsSection = () => (
  <>
    <div className="section-divider" />
    <section aria-labelledby="events-title" className="bg-background section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 id="events-title" className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Eventos</h2>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>
        <div className="space-y-16 md:space-y-24">
          {eventProjects.map((project, index) => (
            <article key={project.id} aria-labelledby={`${project.id}-title`} className={index > 0 ? "border-t border-accent/40 pt-16 md:pt-20" : ""}>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
                <div className="min-w-0">
                  <h3 id={`${project.id}-title`} className="text-2xl md:text-3xl font-bold text-primary mb-5 leading-snug break-words">{project.name}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-8">{project.description}</p>
                  <h4 className="text-lg font-bold text-primary mb-5">Principais responsabilidades</h4>
                  <ul className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                    {project.responsibilities.map((responsibility) => <li key={responsibility} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span>{responsibility}</span></li>)}
                  </ul>
                  <div className="mt-9">
                    <h4 className="text-lg font-bold text-primary mb-5">{project.resultsTitle}</h4>
                    <div className="space-y-4">
                      {project.results.map((result) => <p key={result.text} className="border-l-4 border-secondary pl-4 text-sm leading-relaxed text-muted-foreground"><strong className="block text-3xl font-bold text-primary mb-1">{result.value}</strong>{result.text.slice(result.value.length).trimStart()}</p>)}
                    </div>
                  </div>
                </div>
                <EventMedia project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default EventsSection;