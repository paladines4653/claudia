import type { InputHTMLAttributes } from "react";
import { Label } from "../atoms/label";
import { Input } from "../atoms/input";

interface FormFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export function FormField({
  label,
  error,
  id,
  ...inputProps
}: FormFieldProps) {
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} hasError={!!error} {...inputProps} />
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
