import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle = null,
  children,
  footer = null,
  maxWidth = "max-w-2xl",
  closeOnOutsideClick = false,
  className = "",
}) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (closeOnOutsideClick && e.target === e.currentTarget) {
      if (onClose) onClose();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto whitespace-normal text-left"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`bg-white rounded-2xl w-full shadow-2xl overflow-hidden whitespace-normal text-left animate-in zoom-in-95 duration-150 my-4 max-h-[90vh] flex flex-col ${maxWidth} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        {title && (
          <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 bg-gray-50/50 shrink-0">
            <div className="min-w-0 flex-1">
              {typeof title === "string" ? (
                <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              ) : (
                title
              )}
              {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* MODAL BODY */}
        <div className="p-6 min-w-0 overflow-y-auto flex-1">{children}</div>

        {/* OPTIONAL MODAL FOOTER */}
        {footer && (
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row items-center justify-end gap-3 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
