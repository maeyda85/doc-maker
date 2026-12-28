interface DocumentPreviewProps {
  text: string;
}

export default function DocumentPreview({ text }: DocumentPreviewProps) {
  return (
    <div className="preview">
      <h2>Preview</h2>
      <div className="paper" style={{ whiteSpace: "pre-wrap" }}>
        {text}
      </div>
    </div>
  );
}