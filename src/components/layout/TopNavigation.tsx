
import { Bell, Search, Globe, ChevronDown } from "lucide-react";


export function TopNavigation() {
  return (
    <header className="flex h-12 shrink-0 items-center gap-x-4 border-b border-white/[0.06] bg-background px-4 sm:px-6">
      <div className="flex flex-1 gap-x-4 self-stretch items-center">
        <form className="relative flex flex-1 max-w-md" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-4 text-text-muted"
            aria-hidden="true"
            strokeWidth={1.8}
          />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-6 pr-0 text-sm text-white bg-transparent placeholder:text-text-muted/60 focus:ring-0 focus:outline-none"
            placeholder="Search telemetry, subsystems..."
            type="search"
            name="search"
          />
        </form>
        <div className="flex items-center gap-x-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-white/[0.06] cursor-pointer hover:bg-white/[0.04] transition-colors duration-150">
            <Globe className="h-3.5 w-3.5 text-text-muted" strokeWidth={1.8} />
            <span className="text-xs font-medium text-white">NA - Region 1</span>
            <ChevronDown className="h-3 w-3 text-text-muted" strokeWidth={1.8} />
          </div>
          
          <button type="button" className="relative p-1.5 text-text-muted hover:text-white transition-colors duration-150">
            <span className="sr-only">View notifications</span>
            <Bell className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-danger"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
