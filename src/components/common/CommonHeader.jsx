import React from "react";
import { Link, useInRouterContext, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { buildBreadcrumbs } from "@/utils/breadcrumbs";

const CommonHeader = ({ title, description, elements = [], items }) => {
  const inRouter = useInRouterContext();
  const location = useLocation();
  const pathname = inRouter ? location.pathname : "/";

  const breadcrumbs = buildBreadcrumbs(pathname, { title, items });
  const headingTitle =
    title?.trim() || breadcrumbs[breadcrumbs.length - 1]?.label || "Overview";

  return (
    <header className="border-b border-gray-200/90 pb-4 flex flex-col gap-2">
      {/* Top Tier: Minimal Breadcrumb Trail */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-gray-500 min-w-0">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={`${crumb.label}-${index}`}>
              {index > 0 && (
                <li
                  aria-hidden="true"
                  className="text-gray-300 flex items-center select-none"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                </li>
              )}
              <li className="flex items-center min-w-0">
                {crumb.isCurrent ? (
                  <span
                    aria-current="page"
                    className="inline-flex items-center gap-1.5 font-semibold text-(--color-primary) truncate"
                  >
                    {crumb.isHome && <Home className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate">{crumb.label}</span>
                  </span>
                ) : crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="inline-flex items-center gap-1.5 font-medium text-(--color-text-secondary) hover:text-(--color-primary) transition-colors truncate"
                  >
                    {crumb.isHome && <Home className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate">{crumb.label}</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-medium text-(--color-text-secondary) truncate">
                    {crumb.isHome && <Home className="h-3.5 w-3.5 shrink-0" />}
                    <span className="truncate">{crumb.label}</span>
                  </span>
                )}
              </li>
            </React.Fragment>
          ))}
        </ol>
      </nav>

      {/* Bottom Tier: Clean Page Title + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-(--color-text) truncate">
            {headingTitle}
          </h1>
          {/* {description && (
            <p className="text-xs sm:text-sm text-(--color-text-secondary) mt-0.5 line-clamp-2">
              {description}
            </p>
          )} */}
        </div>

        {elements?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 shrink-0 max-sm:w-full">
            {elements.map((el, index) => (
              <React.Fragment key={index}>{el}</React.Fragment>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default CommonHeader;
