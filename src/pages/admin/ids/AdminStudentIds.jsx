import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  Loader2,
  Users,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { getAllClasses } from "@/services/class.service";
import { API_URL } from "@/utils/constants";
import AdminStudentIdsHeader from "@/components/admin/ids/AdminStudentIdsHeader";
import GeneratedIdCardsGrid from "@/components/admin/ids/GeneratedIdCardsGrid";
import { formatClassLabel } from "@/utils/formatClassLabel";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export function AdminStudentIds() {
  const [selectedClass, setSelectedClass] = useQueryParam("class", "");
  const [classes, setClasses] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const fetchClasses = async () => {
    try {
      setLoadingClasses(true);
      const clsData = await getAllClasses();
      setClasses(clsData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
    } finally {
      setLoadingClasses(false);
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminStudentIdsHeader
          elements={[
            <Button
              key="generate-student-ids"
              variant="primary"
              onClick={handleGenerateIds}
              disabled={!selectedClass || isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Generate ID Cards
                </>
              )}
            </Button>,
          ]}
        />

        {/* Class Selection Card */}
        <Card className="shadow-xs border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-red-50 text-[var(--color-primary)]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-gray-900">
                  Select Target Class
                </CardTitle>
                <CardDescription>
                  Choose a class to generate, preview, and download student ID cards in bulk
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-1.5 md:col-span-2">
                <Label className="text-xs font-semibold text-gray-700">
                  Class <span className="text-red-600">*</span>
                </Label>
                <Select
                  value={selectedClass}
                  disabled={loadingClasses}
                  onValueChange={(val) => {
                    setSelectedClass(val);
                    setGeneratedIds([]);
                  }}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue
                      placeholder={
                        loadingClasses ? "Loading classes..." : "Select a class"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {formatClassLabel(cls)}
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
                variant="primary"
                onClick={handleGenerateIds}
                disabled={!selectedClass || isGenerating}
                className="h-10 w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Generate ID Cards
                  </>
                )}
              </Button>
            </div>

            {selectedClassObj && (
              <div className="p-3 bg-red-50/70 border border-red-200 rounded-lg flex items-center gap-2 text-red-900 text-xs">
                <AlertCircle className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span>
                  Target Class:{" "}
                  <strong>{formatClassLabel(selectedClassObj)}</strong>
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {generatedIds.length > 0 ? (
          <GeneratedIdCardsGrid
            cards={generatedIds}
            entityLabel="Student ID Card"
            onDownloadZip={handleDownloadZip}
            isDownloading={isDownloading}
          />
        ) : (
          !isGenerating && (
            <Card className="border border-dashed border-gray-300 bg-white">
              <CardContent className="py-16 text-center">
                <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  No Student ID Cards Generated
                </h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Select a class above and click &ldquo;Generate ID Cards&rdquo; to preview, print, or download bulk student cards.
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
