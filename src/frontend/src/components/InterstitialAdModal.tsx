import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

interface InterstitialAdModalProps {
  open: boolean;
  onDismiss: () => void;
}

export function InterstitialAdModal({
  open,
  onDismiss,
}: InterstitialAdModalProps) {
  const dismissBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      dismissBtnRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      aria-label="Advertisement"
      open
      className="fixed inset-0 z-50 m-0 flex items-center justify-center bg-background/90 backdrop-blur-sm animate-fade-in w-screen h-screen max-w-none max-h-none p-0 border-0"
      data-ocid="interstitial_ad.dialog"
    >
      {/* Dismiss top-right */}
      <button
        type="button"
        onClick={onDismiss}
        data-ocid="interstitial_ad.close_button"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth tap-target"
        aria-label="Dismiss ad"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Ad content */}
      <div className="w-full max-w-[360px] mx-6 flex flex-col items-center gap-6">
        <div className="w-full rounded-2xl bg-card border-2 border-dashed border-border p-8 flex flex-col items-center gap-3 text-center shadow-elevated">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
            <span className="text-2xl">⏰</span>
          </div>
          <p className="text-xs font-body text-muted-foreground uppercase tracking-widest">
            Advertisement
          </p>
          <div className="w-full h-[120px] rounded-xl bg-muted/60 flex items-center justify-center">
            <span className="text-muted-foreground font-display font-semibold text-lg">
              Smart Alarm Pro Ad
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-body">
            Premium alarm features await. Stay focused!
          </p>
        </div>

        <Button
          ref={dismissBtnRef}
          onClick={onDismiss}
          data-ocid="interstitial_ad.dismiss_button"
          className="w-full h-[52px] text-base font-display font-semibold rounded-2xl"
          variant="outline"
        >
          Continue to Smart Alarm Pro
        </Button>
      </div>
    </dialog>
  );
}
