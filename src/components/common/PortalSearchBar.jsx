import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CornerDownLeft, Search, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  filterPortalFeatures,
  getSearchableFeaturesForUser,
} from "@/utils/portalSearchIndex";

export default function PortalSearchBar({ variant = "light" }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const isMac = useMemo(() => {
    if (typeof navigator === "undefined") return true;
    return /Mac|iPod|iPhone|iPad/i.test(
      navigator.platform || navigator.userAgent || ""
    );
  }, []);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, [open]);

  const allFeatures = useMemo(() => getSearchableFeaturesForUser(user), [user]);

  const results = useMemo(
    () => filterPortalFeatures(allFeatures, query),
    [allFeatures, query]
  );

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Reset search state whenever dialog opens/closes
  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep keyboard-selected row visible in scroll viewport
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector(
      `[data-search-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const handleSelect = (item) => {
    if (!item?.url) return;
    setOpen(false);
    navigate(item.url);
  };

  const handleInputKeyDown = (e) => {
    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleSelect(results[activeIndex] || results[0]);
    }
  };

  const isDark = variant === "dark";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search portal features"
        className={
          isDark
            ? "h-8 w-44 sm:w-64 md:w-72 px-3 rounded-lg bg-gray-800/90 hover:bg-gray-800 border border-gray-700 text-gray-300 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer"
            : "h-8 w-40 sm:w-60 md:w-72 lg:w-80 px-3 rounded-lg bg-gray-100/80 hover:bg-gray-100 border border-gray-200/80 hover:border-red-200 text-gray-500 text-xs flex items-center justify-between gap-2 transition-all cursor-pointer"
        }
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="h-3.5 w-3.5 shrink-0 opacity-70" />
          <span className="truncate">Search features...</span>
        </span>
        <kbd
          className={
            isDark
              ? "hidden sm:inline-flex items-center rounded bg-gray-900 border border-gray-700 px-1.5 py-0.5 text-[10px] font-semibold text-gray-300 shrink-0"
              : "hidden sm:inline-flex items-center rounded bg-white border border-gray-200 px-1.5 py-0.5 text-[10px] font-semibold text-gray-500 shadow-2xs shrink-0"
          }
        >
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="p-0 gap-0 sm:max-w-xl overflow-hidden bg-white border border-gray-200 shadow-2xl rounded-2xl top-[20%] translate-y-0"
        >
          <DialogTitle className="sr-only">Search Portal Features</DialogTitle>
          <DialogDescription className="sr-only">
            Quickly jump to any module or action across your portal.
          </DialogDescription>

          {/* Search Input Bar */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
            <Search className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Search features (e.g. add student, add teacher, fee structure, income)..."
              className="flex-1 bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center rounded bg-gray-100 border border-gray-200 px-1.5 py-0.5 text-[10px] font-medium text-gray-500">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div
            ref={listRef}
            className="max-h-80 overflow-y-auto p-2 divide-y divide-gray-50"
          >
            {results.length === 0 ? (
              <div className="py-10 text-center">
                <Search className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">
                  No matching features found
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Try searching for "add student", "teacher", "income", or "fees".
                </p>
              </div>
            ) : (
              results.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-search-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                      isActive
                        ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                        : "text-[var(--color-text-body)] hover:bg-[var(--color-background)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-[var(--color-primary)] text-white"
                            : "bg-[var(--color-background)] text-[var(--color-text-secondary)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            isActive ? "text-[var(--color-primary)]" : "text-[var(--color-text)]"
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)] truncate">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--color-background)] text-[var(--color-text-secondary)]">
                        {item.category}
                      </span>
                      {isActive && (
                        <CornerDownLeft className="h-3.5 w-3.5 text-[var(--color-primary)] hidden sm:block" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Hint */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
            <span>
              {results.length} feature{results.length === 1 ? "" : "s"} available
            </span>
            <span className="hidden sm:inline-flex items-center gap-3">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>ESC Close</span>
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
