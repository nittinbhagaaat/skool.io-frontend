import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TabsContent } from "@radix-ui/react-tabs";
import { Download, Eye, FileText } from "lucide-react";
import React from "react";
import { viewDocument, downloadDocument } from "@/utils/documentUtils";
import { toast } from "sonner";

const TeacherDocumentsInfo = ({ teacher }) => {
  const handleViewDocument = (document) => {
    if (!document?.file) {
      toast.error("Document file not found");
      return;
    }

    const success = viewDocument(
      "teacher",
      document.file,
      document.name || "Teacher Document"
    );

    if (success) {
      toast.success("Opening document...");
    }
  };

  const handleDownloadDocument = async (document) => {
    if (!document?.file) {
      toast.error("Document file not found");
      return;
    }

    toast.loading("Preparing download...");

    const success = await downloadDocument(
      "teacher",
      document.file,
      document.name || "Teacher Document"
    );

    toast.dismiss();

    if (success) {
      toast.success("Document downloaded successfully!");
    }
  };

  const hasDocument = teacher?.document && teacher?.document?.file;

  return (
    <TabsContent value="documents" className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <FileText className="h-5 w-5 text-red-700" />
            Teacher Documents ({hasDocument ? 1 : 0})
          </h3>
        </div>

        {!hasDocument ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <FileText className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No documents uploaded
            </h3>
            <p className="text-gray-500">
              No documents have been uploaded for this teacher yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            <Card className="hover:shadow-md transition-shadow bg-linear-to-br from-red-50 to-pink-50 border-2 border-red-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {/* Document Icon */}
                  <div className="shrink-0">
                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center shadow-md">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  {/* Document Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-lg mb-1">
                      {teacher?.document?.name || "Untitled Document"}
                    </h4>
                    <div className="flex flex-col gap-1 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <span className="font-medium">Uploaded:</span>
                        {new Date(
                          teacher?.document?.uploadedAt || teacher?.createdAt
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      {teacher?.document?.file && (
                        <p className="flex items-center gap-2">
                          <span className="font-medium">File Type:</span>
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {teacher.document.file
                              .split(".")
                              .pop()
                              .toUpperCase()}
                          </code>
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-4">
                      <Button
                        size="sm"
                        onClick={() => handleViewDocument(teacher?.document)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white border-0 h-10"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          handleDownloadDocument(teacher?.document)
                        }
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white border-0 h-10"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </TabsContent>
  );
};

export default TeacherDocumentsInfo;
