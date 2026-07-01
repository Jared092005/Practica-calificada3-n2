function Footer() {
  return (
    <div className="">
      <div class="flex items-center justify-around w-full max-w-xl p-4 bg-white border border-gray-100 shadow-sm rounded-2xl lg:hidden">
        <div class="flex flex-col items-center justify-center cursor-pointer gap-1 text-indigo-600">
          <div class="flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="0"
            >
              <rect width="7" height="9" x="3" y="3" rx="1" />
              <rect width="7" height="5" x="14" y="3" rx="1" />
              <rect width="7" height="9" x="14" y="12" rx="1" />
              <rect width="7" height="5" x="3" y="16" rx="1" />
            </svg>
          </div>
          <span class="text-xs font-semibold tracking-tight">Dashboard</span>
        </div>

        <div class="flex flex-col items-center justify-center cursor-pointer gap-1 text-slate-500 hover:text-slate-800 transition-colors">
          <div class="flex items-center justify-center w-12 h-12 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" x2="18" y1="20" y2="10" />
              <line x1="12" x2="12" y1="20" y2="4" />
              <line x1="6" x2="6" y1="20" y2="14" />
            </svg>
          </div>
          <span class="text-xs font-medium tracking-tight">Analytics</span>
        </div>

        <div class="flex flex-col items-center justify-center cursor-pointer gap-1 text-slate-500 hover:text-slate-800 transition-colors">
          <div class="flex items-center justify-center w-12 h-12 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <span class="text-xs font-medium tracking-tight">Settings</span>
        </div>

        <div class="flex flex-col items-center justify-center cursor-pointer gap-1 text-slate-500 hover:text-slate-800 transition-colors">
          <div class="flex items-center justify-center w-12 h-12 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3" />
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
          </div>
          <span class="text-xs font-medium tracking-tight">Account</span>
        </div>
      </div>
      <div class="hidden lg:flex items-center justify-center gap-1.5 p-6 border border-gray-100 border-t-3 mt-20">
        <span>2024 SaaS Dash Inc. All rights reserved.</span>
        <span class="text-slate-300"></span>
        <a href="#" class="underline hover:text-slate-600 transition-colors">
          Privacy Policy
        </a>
        <span class="text-slate-300"></span>
        <a href="#" class="underline hover:text-slate-600 transition-colors">
          Terms of Service
        </a>
      </div>
    </div>
  );
}

export default Footer;
