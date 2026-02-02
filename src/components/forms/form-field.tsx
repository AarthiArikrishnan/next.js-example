// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "../ui/textarea";
// import { ChangeEvent } from "react";

// interface FormFieldProps {
//   label: string;
//   name: string;
//   id: string;
//   placeholder?: string;
//   required?: boolean;
//   onChange: (
//     e:
//     | React.ChangeEvent<HTMLInputElement>
//     | React.ChangeEvent<HTMLTextAreaElement>

//     ) => void;
//   error?: string;
//   helperText?: string;
// }

// export const FormField = ({
//   label,
//   name,
//   id,
//   placeholder,
//   required = false,
//   onChange,
//   error,
//   helperText,
//   textarea,
// }: FormFieldProps) => {
//   return (
//     <div className="space-y-2">
//       <Label htmlFor={id}>{label}</Label>
//       {textarea ? (
//         <Textarea
//         id={id}
//         name={name}
//         placeholder={placeholder}
//         required={required}
//         onChange={
//             onChange as (e: React.)
//             ChangeEvent<HTMLTextAreaElement>) => void
//         }
//       />
//       ) : (
//          <input
//         id={id}
//         name={name}
//         placeholder={placeholder}
//         required={required}
//         onChange={
//             onChange as (e: React.
//                 ChangeEvent<HTMLInputElement>) => void
//             }
//       />
//       )}

//       {helperText && (
//         <p className="text-xs text-muted-foreground">{helperText}</p>
//       )}

//       {error && (
//         <p className="text-sm text-destructive">{error}</p>
//       )}
//     </div>
//   );
// };







import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

interface FormFieldProps {
  label: string;
  name: string;
  id: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
  onChange: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
  error: string[];
  helperText?: string;
}

export const FormField = ({
  label,
  name,
  id,
  placeholder,
  required = false,
  textarea = false,
  onChange,
  error,
  helperText,
}: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>

      {textarea ? (
        <Textarea
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          onChange={onChange}
        />
      ) : (
        <Input
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          onChange={onChange}
        />
      )}

      {helperText && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}

      {error && (
        <p className="text-sm text-destructive">{error.join(",")}</p>
      )}
    </div>
  );
};
