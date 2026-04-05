import { Link } from "react-router-dom";
import { ClipboardList, Target, Map, BookOpen, TrendingUp, Award } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const actions = [
  { label: "Take Assessment", path: "/dashboard/assessment", icon: ClipboardList, desc: "Complete your career assessment" },
  { label: "View Recommendations", path: "/dashboard/recommendation", icon: Target, desc: "See your career matches" },
  { label: "Career Roadmap", path: "/dashboard/roadmap", icon: Map, desc: "Follow your learning path" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-1">
          Welcome back, {user?.fullName || "Student"}
        </h1>
        <p className="text-muted-foreground text-sm">Here's your career guidance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((a, i) => (
          <Link
            key={i}
            to={a.path}
            className="bg-card rounded-card p-6 border border-border hover:border-primary/30 transition-all group"
          >
            <a.icon className="text-primary mb-3" size={22} />
            <h3 className="font-semibold text-foreground mb-1">{a.label}</h3>
            <p className="text-xs text-muted-foreground">{a.desc}</p>
          </Link>
        ))}
      </div>

      <div className="bg-card rounded-card p-6 border border-border">
        <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-primary" /> Quick Links
        </h3>
        <div className="space-y-3">
          <Link to="/dashboard/resources" className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
            <BookOpen size={16} className="text-muted-foreground" />
            <span className="text-foreground">Browse Learning Resources</span>
          </Link>
          <Link to="/dashboard/profile" className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
            <Award size={16} className="text-muted-foreground" />
            <span className="text-foreground">Update Your Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
