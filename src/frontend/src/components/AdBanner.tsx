export function AdBanner() {
  return (
    <div
      data-ocid="ad_banner"
      className="flex items-center justify-center bg-muted/40 border-t border-border"
      style={{ height: 50, minHeight: 50 }}
      role="complementary"
      aria-label="Advertisement"
    >
      <span className="text-xs text-muted-foreground font-body tracking-widest uppercase select-none">
        📢 Smart Alarm Pro Ad Space
      </span>
    </div>
  );
}
