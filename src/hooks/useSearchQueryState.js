import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Persists a single string/filter state in URL search params so browser back
 * navigation and refreshes retain search results and filters.
 */
export function useQueryParam(key, defaultValue = "") {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.has(key) ? searchParams.get(key) : defaultValue;

  const setValue = useCallback(
    (nextValue) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const current = prev.has(key) ? prev.get(key) : defaultValue;
          const resolved =
            typeof nextValue === "function" ? nextValue(current) : nextValue;

          if (
            resolved === undefined ||
            resolved === null ||
            resolved === "" ||
            String(resolved) === String(defaultValue)
          ) {
            next.delete(key);
          } else {
            next.set(key, String(resolved));
          }
          return next;
        },
        { replace: true }
      );
    },
    [key, defaultValue, setSearchParams]
  );

  return [value, setValue];
}

/**
 * Batch-updates multiple URL search parameters at once with replace navigation.
 */
export function updateUrlSearchParams(
  setSearchParams,
  updates = {},
  defaults = {}
) {
  setSearchParams(
    (prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([k, v]) => {
        const def = defaults[k];
        if (
          v === undefined ||
          v === null ||
          v === "" ||
          (def !== undefined && String(v) === String(def))
        ) {
          next.delete(k);
        } else {
          next.set(k, String(v));
        }
      });
      return next;
    },
    { replace: true }
  );
}
