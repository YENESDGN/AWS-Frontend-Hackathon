import { Button } from "./button";

type EmptyStateProps = Readonly<{ title: string; hint: string; onClear: () => void }>;

/** Shown when filters leave nothing to list. */
export function EmptyState({ title, hint, onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[3px] bg-paper p-6 text-ground">
      <p className="font-hand text-3xl font-bold">{title}</p>
      <p>{hint}</p>
      <Button variant="solid" onClick={onClear}>
        Filtreleri temizle
      </Button>
    </div>
  );
}
