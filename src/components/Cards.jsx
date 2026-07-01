function Cards() {
  return (
    <section className="flex flex-col gap-4 lg:hidden">
      <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl active:scale-90 transition duration-150 cursor-pointer">
        <div class="flex items-center justify-center w-14 h-14 bg-slate-50 rounded-xl mr-5 text-slate-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <line x1="2" x2="22" y1="10" y2="10" />
          </svg>
        </div>
        <div class="flex flex-col">
          <span class="text-lg font-semibold text-slate-900 tracking-tight">
            Billing
          </span>
          <span class="text-sm text-slate-400 mt-0.5">Invoices and plans</span>
        </div>
      </div>
      <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl active:scale-90 transition duration-150 cursor-pointer">
        <div class="flex items-center justify-center w-14 h-14 bg-slate-50 rounded-xl mr-5 text-slate-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="3" rx="1" />
          </svg>
        </div>
        <div class="flex flex-col">
          <span class="text-lg font-semibold text-slate-900 tracking-tight">
            API Keys
          </span>
          <span class="text-sm text-slate-400 mt-0.5">Manage integrations</span>
        </div>
      </div>
      <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl active:scale-90 transition duration-150 cursor-pointer">
        <div class="flex items-center justify-center w-14 h-14 bg-slate-50 rounded-xl mr-5 text-slate-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        <div class="flex flex-col">
          <span class="text-lg font-semibold text-slate-900 tracking-tight">
            Team
          </span>
          <span class="text-sm text-slate-400 mt-0.5">Manage members</span>
        </div>
      </div>
    </section>
  );
}

export default Cards;
