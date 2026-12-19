import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function DataTable({
  title = null,           // Header title string or node (optional)
  titleIcon = null,       // Header icon component (optional)
  headerBadge = null,     // Badge text/number in header (optional)
  headerActions = null,   // Custom header actions (e.g. search input, select dropdowns)
  showViewMore = false,   // Whether to show "View More" button (optional)
  viewMoreLink = "",      // Navigation link for View More button (optional)
  viewMoreLabel = "View More", // Text for View More button
  onViewMore = null,      // Custom onClick callback for View More
  columns = [],           // Column definitions: { key, label, render, className, headerClassName }
  data = [],              // Row data array
  isLoading = false,
  emptyMessage = "No records found",
  emptyIcon = null,       // Icon for empty state
  pagination = null,      // Backend pagination: { currentPage, totalPages, totalRecords, limit, onPageChange }
  itemsPerPage = 0,       // Client pagination: items per page
  className = "",
  cardWrapper = true,     // Wrap in Card UI container (default true for consistent table cards)
}) {
  const navigate = useNavigate();
  const [localPage, setLocalPage] = useState(1);

  // Determine pagination mode
  const isClientSide = itemsPerPage > 0 && !pagination;
  const hasPagination = pagination || isClientSide;

  let displayData = data;
  let currentPage = 1;
  let totalPages = 1;
  let totalRecords = data.length;
  let limit = itemsPerPage || 10;
  let handlePageChange = () => {};

  if (pagination) {
    currentPage = pagination.currentPage || 1;
    totalPages = pagination.totalPages || 1;
    totalRecords = pagination.totalRecords || 0;
    limit = pagination.limit || 10;
    handlePageChange = pagination.onPageChange;
  } else if (isClientSide) {
    currentPage = localPage;
    limit = itemsPerPage;
    totalRecords = data.length;
    totalPages = Math.ceil(totalRecords / limit) || 1;

    // Safety bounds check
    if (currentPage > totalPages && totalPages > 0) {
      currentPage = totalPages;
    }
    if (currentPage < 1) {
      currentPage = 1;
    }

    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    displayData = data.slice(startIndex, endIndex);

    handlePageChange = (page) => {
      setLocalPage(page);
    };
  }

  const handleViewMoreClick = () => {
    if (onViewMore) {
      onViewMore();
    } else if (viewMoreLink) {
      navigate(viewMoreLink);
    }
  };

  const hasHeader = title || showViewMore || headerBadge !== null || headerActions;

  const tableContent = (
    <div className={`w-full ${className}`}>
      {/* Header section if title, headerActions, or viewMore is configured */}
      {hasHeader && (
        <div className="bg-[var(--color-background)] border-b border-[var(--color-border)] py-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {titleIcon && (
              <div className="p-2 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] shadow-2xs flex items-center justify-center">
                {titleIcon}
              </div>
            )}
            {title && (
              <h3 className="text-base font-bold text-[var(--color-text)] tracking-tight">
                {title}
              </h3>
            )}
            {headerBadge !== null && headerBadge !== undefined && (
              <Badge variant="outline" className="bg-gray-200/80 text-gray-700 font-semibold text-xs px-2.5 py-1 border-0 ml-1">
                {headerBadge}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {headerActions}

            {showViewMore && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleViewMoreClick}
                className="text-xs font-semibold text-gray-700 hover:text-red-700 hover:bg-gray-50 border-gray-200 flex items-center gap-1.5 px-3 py-1.5 rounded-lg shadow-2xs transition-colors shrink-0"
              >
                <span>{viewMoreLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Table Content */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-8 flex justify-center items-center">
            <LoadingComponent fullScreen={false} />
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-gray-50/80">
              <TableRow className="border-b border-gray-100">
                {columns.map((col, index) => (
                  <TableHead
                    key={col.key || index}
                    className={`font-semibold text-xs text-gray-600 py-3.5 ${col.headerClassName || ""}`}
                  >
                    {col.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayData.length > 0 ? (
                displayData.map((row, rowIndex) => (
                  <TableRow
                    key={row._id || row.id || rowIndex}
                    className="hover:bg-gray-50/60 transition-colors border-b border-gray-100"
                  >
                    {columns.map((col, colIndex) => (
                      <TableCell
                        key={col.key || colIndex}
                        className={`py-3 ${col.className || ""}`}
                      >
                        {col.render
                          ? col.render(row, (currentPage - 1) * limit + rowIndex)
                          : row[col.key]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="text-center py-10 text-gray-500"
                  >
                    {emptyIcon || <Inbox className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
                    <p className="text-sm font-medium">{emptyMessage}</p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination Footer */}
      {hasPagination && totalPages > 1 && !isLoading && (
        <div className="border-t border-gray-100 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/30">
          <div className="text-xs text-gray-500 font-medium">
            Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * limit + 1}</span> to{" "}
            <span className="font-semibold text-gray-900">{Math.min(currentPage * limit, totalRecords)}</span> of{" "}
            <span className="font-semibold text-gray-900">{totalRecords}</span> entries
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 text-xs font-medium"
            >
              <ChevronLeft className="h-3.5 w-3.5 mr-1" />
              Previous
            </Button>

            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, idx) => {
                const page = idx + 1;
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => handlePageChange(page)}
                      className={
                        currentPage === page
                          ? "bg-red-700 hover:bg-red-800 text-white h-8 min-w-8 text-xs font-bold"
                          : "h-8 min-w-8 text-xs"
                      }
                    >
                      {page}
                    </Button>
                  );
                } else if (
                  page === currentPage - 2 ||
                  page === currentPage + 2
                ) {
                  return (
                    <span key={page} className="px-1 text-xs text-gray-400 select-none">
                      ...
                    </span>
                  );
                }
                return null;
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 text-xs font-medium"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  if (cardWrapper) {
    return (
      <Card className="border p-0 border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white">
        <CardContent className="p-0">{tableContent}</CardContent>
      </Card>
    );
  }

  return tableContent;
}
