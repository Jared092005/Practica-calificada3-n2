import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext.jsx";

export default function Header() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <header className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4731d8] text-white shadow-sm">
              <span className="text-lg font-bold">🚀</span>
            </div>

            <div>
              <span className="block text-lg font-semibold text-slate-900 lg:hidden">
                SaaSFlow
              </span>
            </div>

            <div className="hidden lg:flex lg:items-center lg:ml-3">
              <span className="ml-1 text-xl font-semibold text-slate-900">
                SaaS Dash
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex md:items-center md:gap-3">
              <div className="text-right">
                <div className="text-sm font-medium text-slate-900">
                  {user?.name || "User"}
                </div>
                <div className="text-xs text-slate-400">
                  {user?.role || "Account"}
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                {user?.avatar || "👤"}
              </div>
            </div>

            <div className="md:hidden">
              <div className="h-9 w-9 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {user?.avatar || "👤"}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7"
                />
              </svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>
      <section className="">
        <div className="p-4 mt-3 flex flex-col gap-3">
          <p className="font-bold text-xl lg:text-4xl">
            Hola de nuevo, {user?.name || "Usuario"}
          </p>
          <p className="text-gray-600 lg:hidden">
            Manage your account settings and preferences here.
          </p>
          <p className="hidden lg:inline lg:text-gray-600 lg:text-lg">
            Here's what's happening with your workspace today.
          </p>
        </div>
      </section>
    </>
  );
}
