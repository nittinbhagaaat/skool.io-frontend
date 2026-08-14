import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CreditCard,
  Download,
  Loader2,
  Users,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { getAllClasses } from "@/services/class.service";
import { API_URL } from "@/utils/constants";
import AdminStudentIdsHeader from "@/components/admin/ids/AdminStudentIdsHeader";

export function AdminStudentIds() {
  const [selectedClass, setSelectedClass] = useState("");
  const [classes, setClasses] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const fetchClasses = async () => {
    try {
      const clsData = await getAllClasses();
      setClasses(clsData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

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
        `${API_URL}/ids/students/download`,
        { classId: selectedClass },
        { responseType: "blob" }
      );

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

  const selectedClassObj = classes.find((c) => c._id === selectedClass);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminStudentIdsHeader />

        {/* Class Selection Card */}
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-red-50 text-red-700">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-gray-900">
                  Select Target Class
                </CardTitle>
                <CardDescription>
                  Choose a class to generate student ID cards in bulk
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm font-medium">
                  Class <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={selectedClass}
                  onValueChange={(val) => {
                    setSelectedClass(val);
                    setGeneratedIds([]);
                  }}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-xs text-muted-foreground">
                        No classes available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateIds}
                disabled={!selectedClass || isGenerating}
                className="h-10 bg-red-700 hover:bg-red-800 text-white font-semibold shadow-sm w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Generate ID Cards
                  </>
                )}
              </Button>
            </div>

            {selectedClassObj && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md flex items-center gap-2 text-red-800 text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>
                  Selected Class: <strong>{selectedClassObj.className}</strong>
                </span>
              </div>
            )}
          </CardContent>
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
                        {idCard.name || `Student #${index + 1}`}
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
                          title={`Student ID Card ${index + 1}`}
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
                <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  No Student ID Cards Generated
                </h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Select a class above and click "Generate ID Cards" to create bulk cards.
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
