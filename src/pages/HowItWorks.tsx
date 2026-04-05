import { Link } from "react-router-dom";
import { Brain, Cpu, Map, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Brain,
    step: "01",
    title: "Thoughtful Assessment",
    desc: "Answer a curated set of questions designed to uncover your interests, aptitudes, personality traits, and values. No timers, no pressure — just honest reflection.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI-Powered Matching",
    desc: "Our algorithms analyze your responses using behavioral science frameworks and career data to identify the best-fit career paths for you.",
  },
  {
    icon: Map,
    step: "03",
    title: "Personalized Roadmap",
    desc: "Receive a step-by-step career roadmap with skill milestones, learning resources, and progression markers from beginner to advanced.",
  },
];

export default function HowItWorks() {
  return (
    <div>
      <section className="section-padding">
        <div className="max-container text-center py-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">The Process</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            How <span className="text-gradient-orange">Chanakya</span> Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to career clarity. No complexity, no confusion.
          </p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="max-container space-y-6">
          {steps.map((s, i) => (
            <div key={i} className="bg-card rounded-card p-8 md:p-10 border border-border flex flex-col md:flex-row items-start gap-6 hover:border-primary/20 transition-all">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <s.icon className="text-primary" size={28} />
              </div>
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Step {s.step}</span>
                <h3 className="text-2xl font-heading font-semibold text-foreground mt-1 mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="max-container text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Ready to Begin?</h2>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-button bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-orange-glow transition-all glow-orange glow-orange-hover"
          >
            Start Assessment <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
