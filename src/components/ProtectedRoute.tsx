import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  requiredRole?: string;
}

export default function ProtectedRoute({ requiredRole }: ProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="animate-spin text-primary mb-2 mx-auto" size={32} />
          <p className="text-sm text-muted-foreground">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // User ko login par bhejo par yaad rakho wo kahan jane ki koshish kar raha tha
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role checking logic (Case-insensitive aur Role array handling ke liye)
  if (requiredRole) {
    const userRole = user?.role?.toUpperCase();
    const targetRole = requiredRole.toUpperCase();
    
    // Agar role match nahi karta (checking both "ROLE_ADMIN" and "ADMIN")
    const hasRole = userRole === targetRole || userRole === `ROLE_${targetRole}`;
    
    if (!hasRole) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <Outlet />;
}