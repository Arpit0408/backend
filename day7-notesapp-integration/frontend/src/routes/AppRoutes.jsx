import React from "react";
import { Routes, Route } from "react-router-dom";
import Form from "../Pages/Form";
import App from "../App";

const AppRoutes = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col p-4 selection:bg-indigo-500 selection:text-white">
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/manage-notes" element={<Form />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
