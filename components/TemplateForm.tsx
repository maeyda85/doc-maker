import { ChangeEvent, FormEvent } from "react";

interface TemplateFormProps {
  template: string;
  onTemplateChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  blankCount: number;
  values: string[];
  onValueChange: (index: number, value: string) => void;
  fileName: string;
  onFileNameChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function TemplateForm({
  template,
  onTemplateChange,
  blankCount,
  values,
  onValueChange,
  fileName,
  onFileNameChange,
  onSubmit,
  loading,
}: TemplateFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Template</h2>

      <label>
        Paste your template (use ____ for each blank)
        <textarea
          rows={8}
          value={template}
          onChange={onTemplateChange}
        />
      </label>

      <h2>Fill the blanks</h2>
      {blankCount === 0 && (
        <p>No blanks found. Add ____ to your template to create fields.</p>
      )}
      {Array.from({ length: blankCount }, (_, i) => (
        <label key={i}>
          Blank {i + 1}
          <input
            value={values[i] ?? ""}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onValueChange(i, e.target.value)
            }
            placeholder={`Value for blank ${i + 1}`}
          />
        </label>
      ))}

      <label>
        File name
        <input value={fileName} onChange={onFileNameChange} placeholder="document" />
      </label>

      <button type="submit" disabled={loading || blankCount === 0}>
        {loading ? "Creating..." : "Make Document"}
      </button>
    </form>
  );
}