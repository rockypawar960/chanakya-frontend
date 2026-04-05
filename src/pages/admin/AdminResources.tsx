const resources = [
  { id: 1, title: "CS50: Introduction to Computer Science", type: "Course", source: "Harvard", free: true, status: "Published" },
  { id: 2, title: "The Odin Project", type: "Course", source: "Community", free: true, status: "Published" },
  { id: 3, title: "React – The Complete Guide", type: "Course", source: "Udemy", free: false, status: "Published" },
  { id: 4, title: "System Design Primer", type: "Article", source: "GitHub", free: true, status: "Published" },
  { id: 5, title: "Tech Interview Handbook", type: "Article", source: "GitHub", free: true, status: "Draft" },
];

export default function AdminResources() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold text-foreground">Resources</h1>
        <button className="rounded-button bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-orange-glow transition-all">
          Add Resource
        </button>
      </div>

      <div className="bg-card rounded-card border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Type</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Free</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((r) => (
              <tr key={r.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                <td className="px-5 py-4 text-foreground">{r.title}</td>
                <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">{r.type}</td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${r.free ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {r.free ? "Free" : "Paid"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${r.status === "Published" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {r.status}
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
