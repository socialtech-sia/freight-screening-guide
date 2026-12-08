import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { COUNTRIES } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

const FIELD = "h-12 w-full rounded-2xl border border-border bg-background/70 px-4 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/15";

interface FieldProps {
  label: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ label, hint, children }: FieldProps): React.JSX.Element {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-foreground">{label}{hint && <span className="ml-1.5 font-normal text-muted-foreground">{hint}</span>}</span>
      {children}
    </label>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>): React.JSX.Element {
  return <input {...props} className={cn(FIELD, className)} />;
}

interface CountrySelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  placeholder?: string;
}

export function CountrySelect({ placeholder = "Select country…", className, ...props }: CountrySelectProps): React.JSX.Element {
  return (
    <div className="relative">
      <select {...props} className={cn(FIELD, "appearance-none pr-10", className)}>
        <option value="">{placeholder}</option>
        {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name} ({c.code})</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

interface PrimaryButtonProps {
  children: ReactNode;
  type?: "button" | "submit";
  isDisabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function PrimaryButton({ children, type = "submit", isDisabled = false, onClick, className }: PrimaryButtonProps): React.JSX.Element {
  return (
    <button type={type} disabled={isDisabled} onClick={onClick} className={cn("inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", className)}>
      {children}
    </button>
  );
}
