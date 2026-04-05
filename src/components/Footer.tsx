import { Link } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-container px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <BrandLogo />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Ancient wisdom meets modern AI to guide your career path. Discover your true potential with personalized, intelligent mentorship.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2">
              {["About", "How It Works", "Assessment", "Resources"].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(/ /g, "-")}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Account</h4>
            <ul className="space-y-2">
              {["Login", "Register", "Dashboard"].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 Chanakya – The Mentor. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Crafted with ancient wisdom & modern intelligence.</p>
        </div>
      </div>
    </footer>
  );
}
