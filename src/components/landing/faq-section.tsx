import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./section-heading";

const FAQS = [
  {
    question: "Is this legal advice?",
    answer: "No. CargoScreen is an informational screening tool, not a legal consultation. It helps you identify measures and keep a dated record, but your compliance team or legal adviser remains responsible for the final decision.",
  },
  {
    question: "Where does the data come from?",
    answer: "From primary sources: EU TARIC, updated daily; consolidated EUR-Lex texts of Regulations (EU) 833/2014 and 765/2006; and CHPL. Every verdict points back to the relevant source rather than a second-hand aggregator.",
  },
  {
    question: "Do you support Ukrainian or EAEU codes?",
    answer: "UKTZED and EAEU TN VED support are on the roadmap. National duty rates for those nomenclatures will follow later; the current live nomenclature is EU TARIC/CN.",
  },
  {
    question: "Can CargoScreen suggest alternative routes?",
    answer: "Level-3 alternative routes are coming. They will help compare possible routing options without treating a different route as a way to bypass applicable controls.",
  },
  {
    question: "Do you work with companies based in Russia?",
    answer: "No. CargoScreen does not provide its services to companies based in the Russian Federation.",
  },
  {
    question: "Are my screenings confidential?",
    answer: "Yes. Your checks are private, and dated snapshots keep the supporting record confidential. Your routes, commodity codes and screening history are not published on the landing page or shared as public examples.",
  },
];

export function FaqSection(): React.JSX.Element {
  return (
    <section id="faq" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/2 top-24 size-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="FAQ" title="Straight answers before you start" text="What CargoScreen does, where the data comes from and what is still on the roadmap." />
        <div className="mt-12 space-y-3">
          {FAQS.map((item) => (
            <details key={item.question} className="glass-panel group rounded-2xl open:border-primary/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-left text-base font-bold text-foreground [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-6 pb-6 text-sm leading-7 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
