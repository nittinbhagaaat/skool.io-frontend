import { Link, useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Download, FileSpreadsheet, Loader2 } from "lucide-react";
import AdminReportsHeader from "@/components/admin/reports/AdminReportsHeader";

const REPORT_LINKS = [
  { label: "Students", to: "/school/reports/students" },
  { label: "Teachers", to: "/school/reports/teachers" },
  { label: "Attendance", to: "/school/reports/attendance" },
  { label: "Fees", to: "/school/reports/fees" },
  { label: "Accounts", to: "/school/reports/accounts" },
  { label: "Payroll", to: "/school/reports/payroll" },
  { label: "Transport", to: "/school/reports/transport" },
];

export default function ReportPageLayout({
  title,
  subtitle,
  icon: Icon = FileSpreadsheet,
  onDownload,
  downloading = false,
  downloadDisabled = false,
  downloadLabel = "Download Excel Report",
  includes = [],
  notice = null,
  helperNote = "Exports formatted Microsoft Excel (.xlsx) workbook ready for analysis and printing.",
  children,
}) {
  const { pathname } = useLocation();

  const downloadButton = (
    <Button
      type="button"
      variant="primary"
      onClick={onDownload}
      disabled={downloading || downloadDisabled}
    >
      {downloading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Generating Report...
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          {downloadLabel}
        </>
      )}
    </Button>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminReportsHeader title={title} description={subtitle} elements={[downloadButton]} />

        {/* Quick Report Switcher */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-2.5 rounded-xl border border-gray-200 shadow-xs">
          <span className="text-xs font-semibold text-gray-500 px-2">
            Reports:
          </span>
          {REPORT_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Button
                key={item.to}
                asChild
                size="sm"
                variant={active ? "primary" : "ghost"}
                className={
                  active
                    ? "text-xs font-semibold"
                    : "text-xs text-gray-600 hover:text-[var(--color-primary)]"
                }
              >
                <Link to={item.to}>{item.label}</Link>
              </Button>
            );
          })}
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Configuration & Export Card */}
          <Card className="lg:col-span-2 border border-gray-200 shadow-xs">
            <CardHeader className="border-b border-gray-100 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-red-50 text-[var(--color-primary)] shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold text-gray-900">
                      {title}
                    </CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      {subtitle}
                    </CardDescription>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="text-[11px] font-mono bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0"
                >
                  .XLSX
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-5">
              {children}

              {notice && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 leading-relaxed whitespace-normal break-words">
                  {notice}
                </div>
              )}

              <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-gray-500">{helperNote}</p>
                {downloadButton}
              </div>
            </CardContent>
          </Card>

          {/* Included Columns / Summary Card */}
          <Card className="border border-gray-200 shadow-xs">
            <CardHeader className="border-b border-gray-100 pb-3">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-[var(--color-primary)]" />
                Included in Workbook
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <ul className="space-y-2.5">
                {includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-gray-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
