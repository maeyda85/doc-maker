import { Document, Packer, Paragraph, TextRun } from "docx";

export async function generateDocx(text: string): Promise<Blob> {
  const children: Paragraph[] = text.split("\n").map(
    (line: string) =>
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: line })],
      })
  );

  const doc = new Document({
    sections: [{ children }],
  });

  return Packer.toBlob(doc);
}