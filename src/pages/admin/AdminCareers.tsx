const careers = [
  { id: 1, title: "Software Engineer", category: "Technology", paths: 3, status: "Active" },
  { id: 2, title: "Data Scientist", category: "Technology", paths: 2, status: "Active" },
  { id: 3, title: "Product Manager", category: "Management", paths: 2, status: "Active" },
  { id: 4, title: "UX Designer", category: "Design", paths: 1, status: "Draft" },
  { id: 5, title: "Financial Analyst", category: "Finance", paths: 2, status: "Active" },
];

export default function AdminCareers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold text-foreground">Career Profiles</h1>
        <button className="rounded-button bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-orange-glow transition-all">
          Add Career
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {careers.map((c) => (
          <div key={c.id} className="bg-card rounded-card p-5 border border-border hover:border-primary/20 transition-all">
            <h3 className="font-semibold text-foreground mb-1">{c.title}</h3>
            <p className="text-xs text-muted-foreground mb-3">{c.category} · {c.paths} paths</p>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.status === "Active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
