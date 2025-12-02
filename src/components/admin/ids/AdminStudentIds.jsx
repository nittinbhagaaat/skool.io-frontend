// pages/admin/AdminStudentIds.jsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Download,
  Loader2,
  Users,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { getAllClasses } from "@/services/class.service";
import { API_URL } from "@/utils/constants";
import { useNavigate } from "react-router-dom";

export function AdminStudentIds() {
  const [selectedClass, setSelectedClass] = useState("");
  const [classes, setClasses] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleGenerateIds = async () => {
    if (!selectedClass) {
      toast.error("Please select a class first");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await axios.post(`${API_URL}/ids/students/generate`, {
        classId: selectedClass,
      });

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
        `${API_URL}/ids/students/download`,
        { classId: selectedClass },
        { responseType: "blob" }
      );

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `student-id-cards-${selectedClass}.zip`);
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

  const fetchClasses = async () => {
    const classes = await getAllClasses();
    if (classes && classes.length > 0) {
      setClasses(classes || []);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);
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
                    Student ID Cards
                  </h1>
                  <p className="text-xs text-gray-500">
                    Generate and download student ids
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Class Selection Card */}
        <Card className="my-8 border-2 border-gray-200 shadow-lg p-0">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-red-700" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Select Class
                </h2>
                <p className="text-sm text-gray-600">
                  Choose a class to generate ID cards
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Class <span className="text-red-700">*</span>
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => {
                    setSelectedClass(e.target.value);
                    setGeneratedIds([]);
                  }}
                  className="w-full h-12 px-4 rounded-lg border-2 border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  <option value="">Select a class</option>
                  {classes.length > 0 ? (
                    classes.map((cls) => (
                      <option key={cls._id} value={cls._id}>
                        {cls.className}
                      </option>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-sm text-muted-foreground">
                      No classes available
                    </div>
                  )}
                </select>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleGenerateIds}
                  disabled={!selectedClass || isGenerating}
                  className="w-full h-12 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Generate ID Cards
                    </>
                  )}
                </Button>
              </div>
            </div>

            {selectedClass && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="h-5 w-5" />
                  <span className="font-semibold">
                    Selected:{" "}
                    {classes.find((c) => c._id === selectedClass)?.className}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Generated IDs Display */}
        {generatedIds.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Badge className="bg-green-100 text-green-700 px-4 py-2">
                  <CheckCircle className="h-4 w-4" />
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
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Download ZIP
                  </>
                )}
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedIds.map((idCard, index) => (
                <Card
                  key={index}
                  className="border-2 p-0 border-gray-200 rounded-none hover:border-blue-300 hover:shadow-xl transition-all overflow-hidden"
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

        {/* Empty State */}
        {!isGenerating && generatedIds.length === 0 && (
          <Card className="border-2 border-dashed border-gray-300">
            <CardContent className="p-16 text-center">
              <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No ID Cards Generated
              </h3>
              <p className="text-gray-600">
                Select a class and click generate to create ID cards
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
