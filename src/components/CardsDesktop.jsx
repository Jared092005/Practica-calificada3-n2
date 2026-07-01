function CardsDesktop() {
  return (
    <div className="hidden lg:block">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl">
          <div class="flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl mr-5 shrink-0">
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
            <span class="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Current Plan
            </span>
            <span class="text-base font-bold text-slate-900 mt-0.5">
              Pro Monthly
            </span>
          </div>
        </div>
        <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl">
          <div class="flex items-center justify-center w-14 h-14 bg-blue-100 text-blue-600 rounded-xl mr-5 shrink-0">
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
              <line x1="6" x2="6.01" y1="6" y2="6" />
              <line x1="6" x2="6.01" y1="12" y2="12" />
              <line x1="6" x2="6.01" y1="18" y2="18" />
              <line x1="10" x2="18" y1="6" y2="6" />
              <line x1="10" x2="18" y1="12" y2="12" />
              <line x1="10" x2="18" y1="18" y2="18" />
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Storage Used
            </span>
            <span class="text-base font-bold text-slate-900 mt-0.5">
              8.4 GB / 20 GB
            </span>
          </div>
        </div>
        <div class="flex items-center w-full max-w-md p-5 bg-white border border-gray-100 shadow-sm rounded-2xl">
          <div class="flex items-center justify-center w-14 h-14 bg-amber-100 text-amber-600 rounded-xl mr-5 shrink-0">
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
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Security Level
            </span>
            <span class="text-base font-bold text-slate-900 mt-0.5">
              Excellent
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardsDesktop;
