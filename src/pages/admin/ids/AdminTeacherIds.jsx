// pages/admin/AdminTeacherIds.jsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Download,
  Loader2,
  GraduationCap,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { API_URL } from "@/utils/constants";
import { useNavigate } from "react-router-dom";

export function AdminTeacherIds() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleGenerateIds = async () => {
    setIsGenerating(true);
    try {
      const response = await axios.post(`${API_URL}/ids/teachers/generate`);

      setGeneratedIds(response.data.idCards);
      toast.success(
        `Generated ${response.data.idCards.length} ID cards successfully!`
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

      // Create download link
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
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Teacher ID Cards
                  </h1>
                  <p className="text-xs text-gray-500">
                    Generate and download teacher ids
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Generate Button Card */}
        <Card className="my-8 border-2 border-gray-200 shadow-lg p-0">
          <CardContent className="p-8 flex md:flex-row flex-col items-center justify-between">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-red-700" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Generate ID Cards
                </h2>
                <p className="text-sm text-gray-600">
                  Create ID cards for all teachers in the system
                </p>
              </div>
            </div>

            <Button
              onClick={handleGenerateIds}
              disabled={isGenerating}
              className="w-full md:w-auto h-12 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all px-8"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <CreditCard className="h-5 w-5 mr-2" />
                  Generate Teacher ID Cards
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <div>
          {/* Generated IDs Display */}
          {generatedIds.length > 0 && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Badge className="bg-green-100 text-green-700 px-4 py-2">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    {generatedIds.length} ID Cards Generated
                  </Badge>
                </div>
                <Button
                  onClick={handleDownloadZip}
                  disabled={isDownloading}
                  className="bg-red-700 hover:bg-red-800 text-white font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="h-5 w-5 mr-2" />
                      Download ZIP
                    </>
                  )}
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedIds.map((idCard, index) => (
                  <Card
                    key={index}
                    className="border-2 p-0 border-gray-200 rounded-none hover:border-purple-300 hover:shadow-xl transition-all overflow-hidden"
                  >
                    <CardContent className="p-0 overflow-hidden">
                      <div
                        className="relative w-full"
                        style={{ paddingBottom: "63%" }}
                      >
                        <iframe
                          srcDoc={idCard.html}
                          className="absolute inset-0 w-full h-full border-0"
                          style={{
                            transform: "scale(1)",
                            transformOrigin: "top left",
                          }}
                          sandbox="allow-same-origin"
                          title={`ID Card ${index + 1}`}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Empty State */}
        {!isGenerating && generatedIds.length === 0 && (
          <Card className="border-2 border-dashed border-gray-300">
            <CardContent className="p-16 text-center">
              <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No ID Cards Generated
              </h3>
              <p className="text-gray-600">
                Click the generate button to create ID cards for all teachers
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
