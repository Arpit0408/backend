import { useState } from "react";
import api from "../api/axios";
import { useLocation, useNavigate } from "react-router-dom";

const Form = () => {
  const location = useLocation();
  const noteToEdit = location.state?.editNote;
  console.log("note To edit is", noteToEdit);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: noteToEdit?.title || "",
    description: noteToEdit?.description || "",
  });

  const handleChnage = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (noteToEdit) {
        const res = await api.put(`/update/${noteToEdit._id}`, formData);
        console.log(res.data);
        setFormData({ title: "", description: "" });
        navigate("/");
      } else {
        const res = await api.post("/create", formData);
        console.log(res.data);
        setFormData({ title: "", description: "" });
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 w-full">
      <div className="w-full max-w-md bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Create Note
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Add your daily notes and thoughts
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="title"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChnage}
              type="text"
              placeholder="e.g. Meeting notes"
              className="w-full px-4 py-3 bg-zinc-800/60 border border-zinc-700/60 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2"
            >
              Description
            </label>
            <textarea
              minLength={20}
              required
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChnage}
              placeholder="Write your note description here..."
              className="w-full px-4 py-3 bg-zinc-800/60 border border-zinc-700/60 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 transition-all duration-200 cursor-pointer"
          >
            Add Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
