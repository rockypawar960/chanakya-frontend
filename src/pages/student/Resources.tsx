import { useState, useEffect } from "react";
import { ExternalLink, BookOpen, Video, FileText } from "lucide-react";
import apiClient from "@/lib/apiClient";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";

interface Resource {
  id: number;
  title: string;
  type: string;
  url: string;
  level: string;
  careerId: number;
}

const typeIcons: Record<string, any> = {
  Course: BookOpen,
  Article: FileText,
  Video: Video,
};

const tabs = ["All", "Course", "Article", "Video"];

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    apiClient
      .get("/resources")
      .then((res) => setResources(res.data))
      .catch((err) => toast.error(err.response?.data?.message || "Failed to load resources."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading resources..." />;

  const filtered = activeTab === "All" ? resources : resources.filter((r) => r.type === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-1">Learning Resources</h1>
        <p className="text-muted-foreground text-sm">Curated resources to support your career journey.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-button text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No resources available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((r) => {
            const Icon = typeIcons[r.type] || FileText;
            return (
              <div key={r.id} className="bg-card rounded-card p-5 border border-border hover:border-primary/20 transition-all flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="text-primary" size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground text-sm">{r.title}</h3>
                    {r.url && (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary shrink-0">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{r.type}</span>
                    {r.level && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{r.level}</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
