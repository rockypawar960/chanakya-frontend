import { useEffect, useState } from "react";
import apiClient from "@/lib/apiClient";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";

interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  level: string;
  stepOrder: number;
  duration: string;
}

interface Career {
  id: number;
  title: string;
}

export default function Roadmap() {
  const [careers, setCareers] = useState<Career[]>([]);
  const [selectedCareerId, setSelectedCareerId] = useState<number | null>(null);
  const [steps, setSteps] = useState<RoadmapStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [stepsLoading, setStepsLoading] = useState(false);

  useEffect(() => {
    apiClient
      .get("/careers")
      .then((res) => {
        setCareers(res.data);
        if (res.data.length > 0) {
          setSelectedCareerId(res.data[0].id);
        }
      })
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load careers."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedCareerId) return;
    setStepsLoading(true);
    apiClient
      .get(`/learning-paths/career/${selectedCareerId}`)
      .then((res) => setSteps(res.data))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load roadmap."))
      .finally(() => setStepsLoading(false));
  }, [selectedCareerId]);

  if (loading) return <LoadingSpinner text="Loading careers..." />;

  const selectedCareer = careers.find((c) => c.id === selectedCareerId);

  // Group steps by level
  const levels = ["Beginner", "Intermediate", "Advanced"];
  const grouped = levels
    .map((level) => ({
      level,
      items: steps.filter((s) => s.level === level).sort((a, b) => a.stepOrder - b.stepOrder),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-1">Career Roadmap</h1>
        <p className="text-muted-foreground text-sm">Your personalized learning path from beginner to advanced.</p>
      </div>

      {/* Career selector */}
      {careers.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {careers.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCareerId(c.id)}
              className={`px-4 py-2 rounded-button text-sm font-medium transition-all ${
                selectedCareerId === c.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      )}

      {stepsLoading ? (
        <LoadingSpinner text="Loading roadmap..." />
      ) : steps.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No learning path available for this career yet.</p>
      ) : (
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border hidden md:block" />
          <div className="space-y-8">
            {grouped.map((section, si) => (
              <div key={si}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold z-10 ${
                    si === 0 ? "bg-primary text-primary-foreground" : si === 1 ? "bg-secondary text-secondary-foreground" : "bg-gold text-secondary-foreground"
                  }`}>
                    {si + 1}
                  </div>
                  <h2 className="text-xl font-heading font-semibold text-foreground">{section.level}</h2>
                </div>
                <div className="md:ml-[52px] space-y-3">
                  {section.items.map((item) => (
                    <div key={item.id} className="bg-card rounded-card p-5 border border-border hover:border-primary/20 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                        {item.duration && (
                          <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">{item.duration}</span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
