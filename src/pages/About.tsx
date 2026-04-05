import { Target, Users, BookOpen, Shield } from "lucide-react";

const values = [
  { icon: Target, title: "Precision", desc: "Our AI delivers highly accurate career matches based on deep analysis." },
  { icon: Users, title: "Empathy", desc: "We understand that career choices shape lives, and treat every user with care." },
  { icon: BookOpen, title: "Wisdom", desc: "Drawing from centuries of mentorship tradition blended with modern science." },
  { icon: Shield, title: "Trust", desc: "Your data and aspirations are handled with utmost privacy and respect." },
];

export default function About() {
  return (
    <div>
      <section className="section-padding">
        <div className="max-container text-center py-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            The Philosophy Behind <span className="text-gradient-orange">Chanakya</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Inspired by the legendary strategist Chanakya, our platform combines ancient principles of understanding human nature with modern AI to deliver career guidance that truly resonates.
          </p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="max-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-card rounded-card p-8 border border-border hover:border-primary/20 transition-all">
                <v.icon className="text-primary mb-4" size={24} />
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-container">
          <div className="bg-card rounded-card p-10 md:p-14 border border-border text-center">
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              To democratize career guidance by making personalized, intelligent mentorship accessible to every student and professional, regardless of background or resources.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
