import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "@/lib/apiClient";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";
import { Loader2, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react";

interface QuestionOption {
  id: number;
  optionText: string;
  optionValue: number;
}

interface Question {
  id: number;
  questionText: string;
  category: string;
  options: QuestionOption[];
}

export default function Assessment() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get("/assessments/questions")
      .then((res) => {
        const data = res.data?.data || res.data;
        if (Array.isArray(data)) {
          setQuestions(data);
        }
      })
      .catch((err) => {
        toast.error("Questions load nahi ho paaye.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Questions taiyar ho rahe hain..." />;

  if (!questions || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle size={48} className="text-yellow-500 mb-4" />
        <h2 className="text-xl font-bold">No Questions Available</h2>
        <p className="text-muted-foreground">Database mein questions add karein.</p>
      </div>
    );
  }

  const q = questions[current];
  const progress = Object.keys(answers).length;
  const isCurrentAnswered = answers[q?.id] !== undefined;

  // 🔥 SIMPLIFIED SELECTION
  const selectAnswer = (questionId: number, val: any) => {
    const numericValue = Number(val);
    setAnswers((prev) => ({ 
      ...prev, 
      [questionId]: numericValue 
    }));
  };

  const handleSubmit = async () => {
    if (progress < questions.length) {
      toast.warning("Saare sawalon ke jawab dein.");
      return;
    }
    
    setSubmitting(true);
    const payload = { answers };

    console.log("Final Payload:", payload);

    try {
      const res = await apiClient.post("/assessments/submit", payload);
      toast.success("Assessment complete!");
      navigate("/recommendation");
    } catch (err: any) {
      toast.error("Submit fail ho gaya.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Career Assessment</h1>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-700" 
          style={{ width: `${(progress / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-card border rounded-xl p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-primary font-bold text-sm uppercase">Question {current + 1} of {questions.length}</span>
          <h2 className="text-xl font-semibold mt-2">{q?.questionText}</h2>
        </div>

        <div className="grid gap-3">
          {q?.options?.map((opt: any) => {
            // Check both possible key names from API
            const val = opt.optionValue !== undefined ? opt.optionValue : opt.option_value;
            const isSelected = answers[q.id] === val;

            return (
              <button
                key={opt.id}
                onClick={() => selectAnswer(q.id, val)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all flex justify-between items-center ${
                  isSelected
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-transparent bg-secondary/50 hover:bg-secondary"
                }`}
              >
                {opt.optionText || opt.option_text}
                {isSelected && <div className="h-2 w-2 bg-primary rounded-full" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
          className="px-6 py-2 bg-secondary rounded-lg disabled:opacity-30"
        >
          Previous
        </button>
        
        {current < questions.length - 1 ? (
          <button
            disabled={!isCurrentAnswered}
            onClick={() => setCurrent(current + 1)}
            className="px-8 py-2 bg-primary text-white rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        ) : (
          <button
            disabled={submitting || progress < questions.length}
            onClick={handleSubmit}
            className="px-8 py-2 bg-primary text-white rounded-lg flex items-center gap-2"
          >
            {submitting ? <Loader2 className="animate-spin" size={18} /> : "Finish"}
          </button>
        )}
      </div>
    </div>
  );
}