import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Download,
  Loader2,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { API_URL } from "@/utils/constants";
import AdminTeacherIdsHeader from "@/components/admin/ids/AdminTeacherIdsHeader";

export function AdminTeacherIds() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleGenerateIds = async () => {
    setIsGenerating(true);
    try {
      const response = await axios.post(`${API_URL}/ids/teachers/generate`);

      setGeneratedIds(response.data.idCards || []);
      toast.success(
        `Generated ${response.data.idCards?.length || 0} ID cards successfully!`
      );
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
      link.setAttribute("download", `teacher-id-cards.zip`);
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminTeacherIdsHeader />

        {/* Action Card */}
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-red-50 text-red-700">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-gray-900">
                    Faculty ID Cards Generation
                  </CardTitle>
                  <CardDescription>
                    Create ID cards for all active teachers registered in the system
                  </CardDescription>
                </div>
              </div>
              <Button
                onClick={handleGenerateIds}
                disabled={isGenerating}
                className="h-10 bg-red-700 hover:bg-red-800 text-white font-semibold shadow-sm px-6"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Generate Teacher ID Cards
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Generated IDs Display */}
        {generatedIds.length > 0 ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  {generatedIds.length} ID Cards Generated
                </Badge>
              </div>
              <Button
                onClick={handleDownloadZip}
                disabled={isDownloading}
                className="bg-red-700 hover:bg-red-800 text-white font-semibold text-xs shadow-sm"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Downloading ZIP...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download All (ZIP)
                  </>
                )}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedIds.map((idCard, index) => {
                const isPortrait = idCard.orientation === "portrait";
                return (
                  <Card
                    key={index}
                    className="border border-gray-200 shadow-sm hover:shadow-md transition-all overflow-hidden bg-white rounded-xl flex flex-col justify-between"
                  >
                    <div className="p-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                      <span className="font-bold text-xs text-gray-800 truncate">
                        {idCard.name || `Teacher #${index + 1}`}
                      </span>
                      <Badge variant="outline" className="text-[10px] uppercase font-mono bg-white text-gray-600">
                        {idCard.orientation || "Landscape"}
                      </Badge>
                    </div>
                    <CardContent className="p-4 flex items-center justify-center bg-slate-50/80">
                      <div
                        className="w-full relative shadow-md rounded-xl overflow-hidden border border-gray-300 bg-white"
                        style={{
                          aspectRatio: isPortrait ? "265 / 420" : "420 / 265",
                          maxWidth: isPortrait ? "265px" : "420px",
                          margin: "0 auto",
                        }}
                      >
                        <iframe
                          srcDoc={idCard.html}
                          className="w-full h-full border-0 select-none pointer-events-none"
                          title={`Teacher ID Card ${index + 1}`}
                        />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          !isGenerating && (
            <Card className="border border-dashed border-gray-300 bg-white">
              <CardContent className="py-16 text-center">
                <GraduationCap className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  No Teacher ID Cards Generated
                </h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Click "Generate Teacher ID Cards" above to create cards for all teachers.
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
