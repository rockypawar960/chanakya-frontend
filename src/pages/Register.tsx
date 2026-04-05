import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);

  const names = fullName.trim().split(" ");
  const fName = names[0];
  const lName = names.length > 1 ? names.slice(1).join(" ") : "NotProvided"; // Backend mandatory hai toh default diya

  try {
    await register({
      email,
      password,
      firstName: fName,
      lastName: lName,
      classOrYear: "",
      stream: "",
      interests: ""
    });
    navigate("/login");
  } catch (err: any) {
    // Backend validation errors dikhane ke liye
    const errorData = err.response?.data?.data;
    if (errorData && typeof errorData === 'object') {
       Object.values(errorData).forEach((msg: any) => toast.error(msg));
    } else {
       toast.error(err.response?.data?.message || "Registration failed");
    }
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div className="section-padding min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Begin Your Journey</h1>
          <p className="text-muted-foreground">Create your account to get started</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-card rounded-card p-8 border border-border card-shadow space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-button border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Your full name"
              required
              disabled={submitting}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-button border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="you@example.com"
              required
              disabled={submitting}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-button border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="••••••••"
              required
              disabled={submitting}
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-button bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-orange-glow transition-all glow-orange-hover disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="animate-spin" size={16} />}
            {submitting ? "Creating Account..." : "Create Account"}
          </button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
