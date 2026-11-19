import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../api/axios.js";
import useAuth from "../context/AuthContext.jsx";

const Profile = () => {
  const { user, accessToken, setUser, setAccessToken } = useAuth();
  const [loading, setLoading] = useState(!user);
  const navigate = useNavigate();
  const api = useApi();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!user) {
          const res = await api.get("/auth/user");
          setUser(res.data.data.user);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [accessToken, user, setUser]);

  const handleLogout = () => {
    setUser(null);
    setAccessToken(null);
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500 font-medium">
          <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          Loading profile...
        </div>
      </div>
    );
  }

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-indigo-500 to-purple-600 relative flex items-center justify-center">
          <span className="text-white/30 font-semibold tracking-widest uppercase text-xs">
            User Dashboard
          </span>
        </div>

        <div className="px-6 pb-8 pt-0 relative text-center">
          <div className="-mt-14 mb-4 flex justify-center">
            <div className="w-24 h-24 rounded-full bg-white p-1.5 shadow-md">
              <div className="w-full h-full rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold shadow-inner">
                {initial}
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            {user?.name || "Anonymous User"}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {user?.email || "No email provided"}
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Active Session
          </div>

          <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-100 text-left space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Full Name</span>
              <span className="text-slate-800 font-semibold">
                {user?.name || "—"}
              </span>
            </div>
            <div className="border-t border-slate-200/60"></div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Email</span>
              <span className="text-slate-800 font-semibold">
                {user?.email || "—"}
              </span>
            </div>
            <div className="border-t border-slate-200/60"></div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Auth Status</span>
              <span className="text-indigo-600 font-medium text-xs bg-indigo-50 px-2 py-0.5 rounded-md">
                Access Token Verified
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-6 py-2.5 px-4 bg-slate-100 hover:bg-red-50 hover:text-red-600 active:bg-red-100 text-slate-700 text-sm font-medium rounded-xl border border-slate-200 hover:border-red-200 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
