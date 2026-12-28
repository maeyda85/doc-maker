import { ChangeEvent, FormEvent } from "react";
import { DocumentData } from "@/lib/types";

interface FormFieldsProps {
  data: DocumentData;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function FormFields({ data, onChange, onSubmit, loading }: FormFieldsProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Document details</h2>

      <label>
        Title
        <input
          name="title"
          value={data.title}
          onChange={onChange}
          placeholder="Quarterly Report"
          required
        />
      </label>

      <label>
        Author
        <input name="author" value={data.author} onChange={onChange} placeholder="Jane Doe" />
      </label>

      <label>
        Company
        <input name="company" value={data.company} onChange={onChange} placeholder="Acme Inc." />
      </label>

      <label>
        Date
        <input type="date" name="date" value={data.date} onChange={onChange} />
      </label>

      <label>
        Content
        <textarea
          name="content"
          rows={10}
          value={data.content}
          onChange={onChange}
          placeholder="Write paragraphs. Separate paragraphs with a blank line."
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Make Document"}
      </button>
    </form>
  );
}