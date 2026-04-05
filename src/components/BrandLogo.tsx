import { Link } from "react-router-dom";

interface BrandLogoProps {
  compact?: boolean;
  linkTo?: string;
}

export function BrandLogo({ compact = false, linkTo = "/" }: BrandLogoProps) {
  return (
    <Link to={linkTo} className="flex items-center gap-3 group">
      {/* Yantra-inspired geometric symbol */}
      <div className="relative flex items-center justify-center w-9 h-9 shrink-0">
        {/* Outer ring */}
        <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full">
          <circle
            cx="20" cy="20" r="17"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="1.5"
            className="group-hover:opacity-100 opacity-80 transition-opacity"
          />
          {/* Inner triangle (upward - Shri Yantra inspired) */}
          <polygon
            points="20,7 32,30 8,30"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Inner triangle (downward) */}
          <polygon
            points="20,33 8,10 32,10"
            fill="none"
            stroke="url(#logoGradReverse)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            opacity="0.5"
          />
          {/* Center dot */}
          <circle cx="20" cy="20" r="2" fill="url(#logoGrad)" />
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(25, 95%, 53%)" />
              <stop offset="100%" stopColor="hsl(48, 96%, 53%)" />
            </linearGradient>
            <linearGradient id="logoGradReverse" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="hsl(25, 95%, 53%)" />
              <stop offset="100%" stopColor="hsl(48, 96%, 53%)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Text mark */}
      <div className="flex flex-col leading-none">
        <span
          className="text-[1.35rem] font-bold tracking-[0.18em] uppercase bg-clip-text text-transparent"
          style={{
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            backgroundImage: "linear-gradient(135deg, hsl(25, 95%, 53%), hsl(48, 96%, 53%))",
          }}
        >
          Chanakya
        </span>
        {/* Gold underline */}
        <span
          className="block h-[1.5px] mt-[2px] rounded-full opacity-60"
          style={{
            backgroundImage: "linear-gradient(90deg, hsl(48, 96%, 53%) 0%, transparent 100%)",
            width: "100%",
          }}
        />
        {!compact && (
          <span
            className="text-[0.6rem] tracking-[0.35em] uppercase mt-1 text-muted-foreground font-sans font-medium"
          >
            The Mentor
          </span>
        )}
      </div>
    </Link>
  );
}
