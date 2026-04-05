const questions = [
  { id: 1, text: "I enjoy solving complex logical problems.", category: "Aptitude", status: "Active" },
  { id: 2, text: "I prefer working with people over working alone.", category: "Personality", status: "Active" },
  { id: 3, text: "Creative expression is important to me.", category: "Interest", status: "Active" },
  { id: 4, text: "I am comfortable with uncertainty and ambiguity.", category: "Personality", status: "Draft" },
  { id: 5, text: "I enjoy analyzing data and finding patterns.", category: "Aptitude", status: "Active" },
];

export default function AdminQuestions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold text-foreground">Assessment Questions</h1>
        <button className="rounded-button bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-orange-glow transition-all">
          Add Question
        </button>
      </div>

      <div className="bg-card rounded-card border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Question</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Category</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                <td className="px-5 py-4 text-foreground">{q.text}</td>
                <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">{q.category}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${q.status === "Active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {q.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
