import { useState } from "react";

export default function AppPreferences() {
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English (US)");

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 font-sans">
      <div className="flex items-start gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 leading-tight">
            ⚙️ App Preferences
          </h2>

          <p className="hidden md:block text-sm text-slate-500 mt-0.5">
            Customize your workspace experience
          </p>
        </div>
      </div>

      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex flex-col">
              <span className="font-semibold text-slate-800 text-sm md:text-base">
                <span className="md:hidden">Appearance</span>
                <span className="hidden md:inline">Theme Mode</span>
              </span>
              <span className="text-xs md:text-sm text-slate-400 mt-0.5">
                <span className="md:hidden">
                  Switch between light and dark themes
                </span>
                <span className="hidden md:inline">
                  Switch between light and dark visual styles
                </span>
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-1 rounded-xl md:rounded-full flex items-center w-full md:w-auto">
            <button
              onClick={() => setTheme("light")}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg md:rounded-full transition-all ${
                theme === "light"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Light</span>
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg md:rounded-full transition-all ${
                theme === "dark"
                  ? "bg-indigo-950 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Dark</span>
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <span className="font-medium text-slate-700">
              Interface Language
            </span>
          </div>
          <button className="flex items-center gap-1 text-indigo-600 font-semibold text-sm hover:text-indigo-700">
            {language}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-start md:items-center gap-3">
            <div className="flex flex-col">
              <span className="font-semibold md:font-medium text-slate-800 text-sm md:text-base">
                Email Notifications
              </span>

              <span className="md:hidden text-xs text-slate-400 mt-0.5">
                Receive weekly analytics reports
              </span>
            </div>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
              notifications ? "bg-indigo-600" : "bg-slate-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
        <div className="flex items-center justify-between md:hidden pt-2">
          <div className="flex flex-col">
            <span className="font-semibold text-slate-800 text-sm">
              Two-Factor Authentication
            </span>
            <span className="text-xs text-slate-400 mt-0.5">
              Secure your account with 2FA
            </span>
          </div>
          <button className="bg-slate-50 hover:bg-slate-100 text-slate-900 font-semibold text-sm px-4 py-2 rounded-xl transition-colors border border-slate-100">
            Enable
          </button>
        </div>
      </div>
      <div className="hidden md:block mt-10">
        <button className="w-full bg-slate-50 hover:bg-slate-100 text-slate-900 font-semibold py-3 rounded-xl transition border border-slate-100 active:scale-90 duration-150 active:bg-gray-300">
          Reset to Default
        </button>
      </div>
    </div>
  );
}
