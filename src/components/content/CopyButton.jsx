import { useState } from "react";

export function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <button type="button" className="desktop-window__link" onClick={handleCopy}>
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
