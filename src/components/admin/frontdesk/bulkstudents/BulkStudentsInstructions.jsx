import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';
import React from 'react'

const BulkStudentsInstructions = () => {
  return (
    <div className="lg:col-span-1">
      <Card className="shadow-lg border-0">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Instructions
            </h3>
          </div>
          <ol className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                1
              </span>
              <span>Download the template Excel file</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </span>
              <span>Fill in student details in the template</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                3
              </span>
              <span>Save the file in Excel format (.xlsx)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                4
              </span>
              <span>Upload the completed file</span>
            </li>
          </ol>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs font-semibold text-yellow-800 mb-2">
              ⚠️ Important Notes:
            </p>
            <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
              <li>Required fields must be filled</li>
              <li>Date format: YYYY-MM-DD</li>
              <li>Gender: Male/Female/Other</li>
              <li>Category: General/OBC/SC/ST/Other</li>
              <li>Class names must match exactly</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default BulkStudentsInstructions
