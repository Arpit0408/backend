import React, { useState } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";

const ResultCard = ({ currentval }) => {
  const [copied, setCopied] = useState(false);

  if (!currentval) return null;

  const fullUrl = `http://localhost:3000/api/url/${currentval}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 flex justify-between items-center border border-[#D4CEBC] bg-[#FAF8F5] rounded-lg px-3.5 py-2.5">
        <span className="font-mono text-xs sm:text-sm text-[#C84B1F] tracking-tight">
          {fullUrl}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="border border-[#D4CEBC] rounded px-2.5 py-1 text-xs text-[#6B6455] bg-white hover:bg-[#F5F2EB] flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <FiCheck className="text-emerald-600 text-xs" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <FiCopy className="text-xs" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
