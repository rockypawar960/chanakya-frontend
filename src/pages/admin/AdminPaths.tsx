const paths = [
  { id: 1, career: "Software Engineer", level: "Beginner", steps: 3, status: "Published" },
  { id: 2, career: "Software Engineer", level: "Intermediate", steps: 3, status: "Published" },
  { id: 3, career: "Software Engineer", level: "Advanced", steps: 3, status: "Published" },
  { id: 4, career: "Data Scientist", level: "Beginner", steps: 2, status: "Draft" },
  { id: 5, career: "Product Manager", level: "Beginner", steps: 2, status: "Published" },
];

export default function AdminPaths() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold text-foreground">Learning Paths</h1>
        <button className="rounded-button bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-orange-glow transition-all">
          Add Path
        </button>
      </div>

      <div className="bg-card rounded-card border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Career</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Level</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Steps</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {paths.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                <td className="px-5 py-4 text-foreground">{p.career}</td>
                <td className="px-5 py-4 text-muted-foreground">{p.level}</td>
                <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">{p.steps}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.status === "Published" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {p.status}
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
