import { Users, ClipboardList, Briefcase, BookOpen } from "lucide-react";

const stats = [
  { label: "Total Users", value: "1,247", icon: Users },
  { label: "Assessments Taken", value: "3,891", icon: ClipboardList },
  { label: "Career Paths", value: "24", icon: Briefcase },
  { label: "Resources", value: "156", icon: BookOpen },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-heading font-bold text-foreground">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-card rounded-card p-5 border border-border">
            <div className="flex items-center justify-between mb-3">
              <s.icon className="text-primary" size={20} />
              <span className="text-2xl font-bold text-foreground">{s.value}</span>
            </div>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
