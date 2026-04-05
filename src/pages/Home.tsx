import { Link } from "react-router-dom";
import { Brain, Map, FlaskConical } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import aboutBg from "@/assets/about-bg.jpg";

const features = [
  { icon: Brain, title: "AI Career Assessment", desc: "Smart analysis of your skills, interests and aptitude." },
  { icon: Map, title: "Personalized Roadmaps", desc: "Step-by-step learning paths tailored to your goals." },
  { icon: FlaskConical, title: "Real-World Projects", desc: "Hands-on experience with industry-relevant projects." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        <div className="max-container relative z-10 py-20 md:py-32 px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-2 leading-tight">
              Ancient <span className="text-gradient-orange">Wisdom.</span>
            </h1>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-8 leading-tight">
              <span className="text-gradient-orange">Modern</span> Career Intelligence.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-md mb-10 leading-relaxed">
              Harness AI-powered mentorship inspired by the timeless strategies of Chanakya.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground hover:bg-orange-glow transition-all glow-orange glow-orange-hover"
              >
                Get Started
              </Link>
              <Link
                to="/student/roadmap"
                className="inline-flex items-center gap-2 rounded-button border border-foreground/30 px-8 py-3.5 text-base font-semibold text-foreground hover:bg-accent transition-all"
              >
                Explore Roadmaps
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${aboutBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/80" />
        <div className="max-container relative z-10 py-20 md:py-28 px-4">
          <div className="mb-14">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-gradient-orange uppercase tracking-wide mb-5">
              About Chanakya The Mentor
            </h2>
            <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
              Blending the ancient wisdom of <span className="text-foreground font-semibold">Chanakya</span> with cutting-edge AI to guide and mentor you towards modern <span className="italic text-muted-foreground/80">success.</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <f.icon className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Second About / CTA Section */}
      <section className="section-padding border-t border-border">
        <div className="max-container">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-gradient-orange uppercase tracking-wide mb-5">
            About Chanakya The Mentor
          </h2>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed mb-10">
            Blending the ancient wisdom of <span className="text-foreground font-semibold">Chanakya</span> with cutting-edge AI to guide and mentor you towards modern <span className="italic text-muted-foreground/80">success.</span>
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground hover:bg-orange-glow transition-all glow-orange glow-orange-hover"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
}
