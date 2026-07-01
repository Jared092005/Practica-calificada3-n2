import { useState } from "react";

export default function ProfileSettings() {
  const [displayName, setDisplayName] = useState("Eliseo Borja");
  const [email, setEmail] = useState("eliseoborja26@gmail.com");

  return (
    <div className="p-10 bg-gray-50 rounded-lg">
      <div className="flex gap-4 mb-8">
        <span className="text-3xl">👤</span>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            Profile Settings
          </h1>
          <p className="text-sm text-gray-600">Manage your public identity</p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Display Name
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:border-gray-400"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:border-gray-400"
          />
        </div>

        <p className="text-xs text-gray-400">Last updated: 2 days ago</p>

        <button className="px-6 py-3 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}
