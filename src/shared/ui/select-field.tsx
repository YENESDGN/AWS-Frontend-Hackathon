import type { Option } from "@/shared/music/vocabulary";

type SelectFieldProps<Id extends string> = Readonly<{
  label: string;
  /** Text of the "no choice" entry. */
  anyLabel: string;
  options: readonly Option<Id>[];
  value: Id | undefined;
  onChange: (value: Id | undefined) => void;
}>;

export function SelectField<Id extends string>({ label, anyLabel, options, value, onChange }: SelectFieldProps<Id>) {
  return (
    <label className="flex min-w-0 flex-col gap-1 font-mono text-sm font-bold">
      {label}
      <select
        value={value ?? ""}
        onChange={(event) => onChange(options.find(({ id }) => id === event.target.value)?.id)}
        className="min-h-11 rounded-[3px] border border-ink/40 bg-panel px-3 font-sans text-base font-normal text-ink"
      >
        <option value="">{anyLabel}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
