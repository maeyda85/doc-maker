"use client";
import { useMemo, useState, ChangeEvent } from "react";
import TemplateForm from "@/components/TemplateForm";
import DocumentPreview from "@/components/DocumentPreview";
import { generateDocx } from "@/lib/generateDocx";
import { countBlanks, fillTemplate } from "@/lib/fillTemplate";
import { initialTemplate } from "@/lib/types";

export default function CreatePage() {
  const [template, setTemplate] = useState<string>(initialTemplate);
  const [values, setValues] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string>("document");
  const [loading, setLoading] = useState<boolean>(false);

  const blankCount: number = useMemo(() => countBlanks(template), [template]);
  const filledText: string = useMemo(
    () => fillTemplate(template, values),
    [template, values]
  );

  const handleTemplateChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTemplate(e.target.value);
  };

  const handleValueChange = (index: number, value: string) => {
    setValues((prev: string[]) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleFileNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileName(e.target.value);
  };

  const handleMakeDocument = async (): Promise<void> => {
    setLoading(true);
    try {
      const blob = await generateDocx(filledText);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${fileName.trim() || "document"}.docx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while creating the document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-layout">
      <TemplateForm
        template={template}
        onTemplateChange={handleTemplateChange}
        blankCount={blankCount}
        values={values}
        onValueChange={handleValueChange}
        fileName={fileName}
        onFileNameChange={handleFileNameChange}
        onSubmit={handleMakeDocument}
        loading={loading}
      />
      <DocumentPreview text={filledText} />
    </div>
  );
}