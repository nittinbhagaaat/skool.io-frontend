import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info } from "lucide-react";

export default function BulkUploadInstructions({
  steps = [],
  requiredColumns = [],
  optionalColumns = [],
  notes = [],
}) {
  return (
    <div className="lg:col-span-1 space-y-4">
      <Card className="border border-gray-200/80 shadow-2xs rounded-xl bg-white">
        <CardContent className="p-6 space-y-5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
              <Info className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              Import Instructions
            </h3>
          </div>

          <ol className="space-y-3 text-sm text-gray-700">
            {steps.map((step, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="shrink-0 w-6 h-6 bg-red-50 text-red-700 border border-red-100 rounded-full flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </span>
                <span className="leading-snug pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          {requiredColumns.length > 0 && (
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Required Columns
              </p>
              <div className="flex flex-wrap gap-1.5">
                {requiredColumns.map((col) => (
                  <Badge
                    key={col}
                    variant="outline"
                    className="bg-red-50 text-red-700 border-red-200 font-mono text-[11px]"
                  >
                    {col} *
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {optionalColumns.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Optional Columns
              </p>
              <div className="flex flex-wrap gap-1.5">
                {optionalColumns.map((col) => (
                  <Badge
                    key={col}
                    variant="outline"
                    className="bg-gray-50 text-gray-700 border-gray-200 font-mono text-[11px]"
                  >
                    {col}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {notes.length > 0 && (
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
              <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                Important Notes
              </p>
              <ul className="text-xs text-amber-800 space-y-1 list-disc list-inside">
                {notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
