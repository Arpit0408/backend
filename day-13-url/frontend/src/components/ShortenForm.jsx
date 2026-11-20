import React, { useState } from "react";
import { createShortUrl } from "../api/urls";

const ShortenForm = ({ onUrlCreated, onCurrUrlChange }) => {
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      setLoading(true);
      setErrorMsg("");
      const res = await createShortUrl(inputValue.trim());
      const code = res.data?.shortCode;
      onCurrUrlChange(code);
      setInputValue("");
      if (onUrlCreated) {
        onUrlCreated();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.error || "Failed to shorten URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Paste a long URL here..."
            className="flex-1 border border-[#D4CEBC] rounded-md px-3 py-2 text-xs sm:text-sm font-mono text-[#0E0F14] bg-[#FAF8F5] placeholder-[#8C8270] focus:outline-none focus:border-[#0E0F14] transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#0E0F14] hover:bg-black text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-md transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </form>
      </div>
      {errorMsg && (
        <p className="text-xs text-red-600 pl-8 font-mono">{errorMsg}</p>
      )}
    </div>
  );
};

export default ShortenForm;
