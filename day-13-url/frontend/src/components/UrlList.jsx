import React, { useState, useEffect } from "react";
import { getUrls, deleteUrl } from "../api/urls";
import { FiCopy, FiTrash2, FiCheck } from "react-icons/fi";

const UrlList = ({ refreshKey }) => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(null);

  const fetchUrls = async () => {
    try {
      setLoading(true);
      const res = await getUrls();
      setUrls(res.data?.urls || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, [refreshKey]);

  const handleDelete = async (shortCode) => {
    const ok = window.confirm("Are you sure you want to delete this link?");
    if (!ok) return;

    try {
      await deleteUrl(shortCode);
      setUrls((prev) => prev.filter((item) => item.shortCode !== shortCode));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete URL");
    }
  };

  const handleCopy = async (shortCode) => {
    const fullUrl = `http://localhost:3000/api/url/${shortCode}`;
    await navigator.clipboard.writeText(fullUrl);
    setCopiedCode(shortCode);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="flex items-start gap-3">
      <div className="flex-1">
        <h2 className="text-base font-bold text-[#0E0F14] mb-1">
          Your links ({urls.length})
        </h2>

        {loading ? (
          <p className="text-xs text-[#6B6455] py-2">Loading...</p>
        ) : urls.length === 0 ? (
          <p className="text-xs text-[#6B6455] py-2">No links created yet.</p>
        ) : (
          <div className="divide-y divide-[#E4DFD3]">
            {urls.map((item) => {
              const fullUrl = `http://localhost:3000/api/url/${item.shortCode}`;
              const isCopied = copiedCode === item.shortCode;

              return (
                <div
                  key={item._id || item.shortCode}
                  className="grid grid-cols-[85px_1fr_auto_auto] gap-2 sm:gap-4 items-center py-2 text-xs"
                >
                  <a
                    href={fullUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[#C84B1F] hover:underline font-medium"
                  >
                    {item.shortCode}
                  </a>

                  <span
                    className="text-[#6B6455] truncate text-xs"
                    title={item.originalUrl}
                  >
                    {item.originalUrl.replace(/^https?:\/\//, "")}
                  </span>

                  <span className="font-mono text-[#0E0F14] whitespace-nowrap text-xs">
                    {item.clicks || 0} clicks
                  </span>

                  <div className="flex items-center gap-1.5 border border-[#D4CEBC] rounded px-2 py-0.5 text-xs text-[#6B6455] bg-white hover:bg-[#FAF8F5] transition-colors">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.shortCode)}
                      className="hover:text-[#0E0F14] flex items-center gap-1 cursor-pointer"
                    >
                      {isCopied ? (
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
                    <span className="text-[#D4CEBC]">·</span>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.shortCode)}
                      className="hover:text-red-600 flex items-center gap-1 cursor-pointer"
                    >
                      <FiTrash2 className="text-xs" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UrlList;
