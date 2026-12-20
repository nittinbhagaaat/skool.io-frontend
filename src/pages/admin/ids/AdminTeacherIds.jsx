import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreditCard, Loader2, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { API_URL } from "@/utils/constants";
import AdminTeacherIdsHeader from "@/components/admin/ids/AdminTeacherIdsHeader";
import GeneratedIdCardsGrid from "@/components/admin/ids/GeneratedIdCardsGrid";

export function AdminTeacherIds() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleGenerateIds = async () => {
    setIsGenerating(true);
    try {
      const response = await axios.post(`${API_URL}/ids/teachers/generate`);
      const cards = response.data.idCards || [];
      setGeneratedIds(cards);
      toast.success(`Generated ${cards.length} ID card(s) successfully!`);
    } catch (error) {
      console.error("Error generating ID cards:", error);
      toast.error(
        error.response?.data?.message || "Failed to generate ID cards"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadZip = async () => {
    if (generatedIds.length === 0) {
      toast.error("No ID cards to download");
      return;
    }

    setIsDownloading(true);
    try {
      const response = await axios.post(
        `${API_URL}/ids/teachers/download`,
        {},
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "teacher-id-cards.zip");
      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.success("ID cards downloaded successfully!");
    } catch (error) {
      console.error("Error downloading ID cards:", error);
      toast.error("Failed to download ID cards");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminTeacherIdsHeader
          elements={[
            <Button
              key="generate-teacher-ids"
              variant="primary"
              onClick={handleGenerateIds}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Generate Teacher ID Cards
                </>
              )}
            </Button>,
          ]}
        />

        <Card className="shadow-xs border border-gray-200">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-red-50 text-[var(--color-primary)]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-gray-900">
                    Faculty ID Cards Generation
                  </CardTitle>
                  <CardDescription>
                    Generate, preview, print, or export ID cards for all active faculty members
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="primary"
                onClick={handleGenerateIds}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Generate Teacher ID Cards
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
        </Card>

        {generatedIds.length > 0 ? (
          <GeneratedIdCardsGrid
            cards={generatedIds}
            entityLabel="Teacher ID Card"
            onDownloadZip={handleDownloadZip}
            isDownloading={isDownloading}
          />
        ) : (
          !isGenerating && (
            <Card className="border border-dashed border-gray-300 bg-white">
              <CardContent className="py-16 text-center">
                <GraduationCap className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  No Teacher ID Cards Generated
                </h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Click &ldquo;Generate Teacher ID Cards&rdquo; to create cards for all active teachers.
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
