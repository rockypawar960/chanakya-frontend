import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "@/lib/apiClient";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";
import { Brain, ArrowRight, Sparkles, Target, Briefcase } from "lucide-react";

export default function Recommendation() {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        // Backend API check karein
        const res = await apiClient.get("/assessments/recommendations");
        const data = res.data?.data || res.data;
        
        console.log("AI Recommendations Received:", data);

        if (Array.isArray(data) && data.length > 0) {
          setRecommendations(data);
        }
      } catch (err: any) {
        console.error("Fetch Error:", err);
        // Agar 404 hai toh matlab results generate nahi hue abhi
        if (err.response?.status !== 404) {
          toast.error("Recommendations load nahi ho paayi.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) return <LoadingSpinner text="AI is analyzing your profile..." />;

  if (recommendations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-primary/10 p-6 rounded-full mb-6">
          <Brain size={64} className="text-primary animate-pulse" />
        </div>
        <h2 className="text-3xl font-bold mb-2">No Recommendations Yet</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Bhai, assessment toh submit ho gaya hai, par AI ko match nahi mila. 
          Ya toh backend rules check karo ya assessment phir se try karo.
        </p>
        <button
          onClick={() => navigate("/assessment")}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg"
        >
          Retake Assessment <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6 animate-in slide-in-from-bottom-8 duration-700">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm">
          <Sparkles size={18} />
          AI Generated Analysis
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Your Career Roadmap</h1>
        <p className="text-muted-foreground text-lg">Based on your interests and personality, here are the top matches.</p>
      </div>

      <div className="grid gap-6">
        {recommendations.map((rec, index) => (
          <div 
            key={index} 
            className="group bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Briefcase size={80} />
            </div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {rec.careerName || rec.title || "Career Path"}
                </h3>
                <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5">
                  <Target size={14} />
                  {rec.matchScore || rec.score || 90}% Match
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed text-base mb-6">
                {rec.description || "Based on your technical skills and logical thinking, this path offers great growth opportunities."}
              </p>

              <button className="flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                View Learning Path <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}