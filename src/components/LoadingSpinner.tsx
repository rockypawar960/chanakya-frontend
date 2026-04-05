import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <Loader2 className="animate-spin text-primary" size={28} />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
