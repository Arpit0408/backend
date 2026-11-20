import React, { useState } from "react";
import ShortenForm from "./components/ShortenForm";
import ResultCard from "./components/ResultCard";
import UrlList from "./components/UrlList";

function App() {
  const [currUrl, setCurrUrl] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUrlCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] py-8 sm:py-14 px-4 flex justify-center">
      <div className="w-full max-w-2xl bg-[#F5F2EB] border-[1.5px] border-dashed border-[#D4CEBC] rounded-xl p-5 sm:p-7 space-y-5">
        <div className="flex items-start gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0E0F14] leading-tight">
              Long links?
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6455] mt-0.5">
              Paste a link, get a short one, see how many people clicked it.
            </p>
          </div>
        </div>

        <ShortenForm
          onUrlCreated={handleUrlCreated}
          onCurrUrlChange={setCurrUrl}
        />

        {currUrl && <ResultCard currentval={currUrl} />}

        <UrlList refreshKey={refreshKey} />
      </div>
    </div>
  );
}

export default App;
