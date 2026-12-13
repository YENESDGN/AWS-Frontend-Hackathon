import { Button } from "./button";

type EmptyStateProps = Readonly<{ title: string; hint: string; onClear: () => void }>;

/** Shown when filters leave nothing to list. */
export function EmptyState({ title, hint, onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-ink/15 bg-panel p-6">
      <p className="font-display text-xl">{title}</p>
      <p className="text-sm text-muted">{hint}</p>
      <Button variant="solid" onClick={onClear}>
        Filtreleri temizle
      </Button>
    </div>
  );
}
