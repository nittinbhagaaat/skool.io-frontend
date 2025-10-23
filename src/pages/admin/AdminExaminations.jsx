import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Plus,
  Trash2,
  Save,
  Calendar,
  Eye,
  ArrowLeft,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { getAllClasses } from "@/services/class.service";
import {
  createExamination,
  deleteExaminationById,
  getAllExaminations,
} from "@/services/examination.service";

const AdminExaminations = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [classList, setClassList] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchClasses() {
    try {
      let classes = await getAllClasses();
      console.log("Classes:", classes);
      setClassList(classes || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to fetch classes");
    }
  }

  async function fetchExams() {
    try {
      let exams = await getAllExaminations();
      console.log("Exams:", exams);
      setExams(exams || []);
    } catch (error) {
      console.error("Error fetching exams:", error);
      toast.error("Failed to fetch examinations");
    }
  }

  // Fixed useEffect
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        await Promise.all([fetchClasses(), fetchExams()]);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    startDate: "",
    endDate: "",
    selectedClasses: [],
  });

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle class selection
  const handleClassToggle = (classId) => {
    setFormData((prev) => ({
      ...prev,
      selectedClasses: prev.selectedClasses.includes(classId)
        ? prev.selectedClasses.filter((id) => id !== classId)
        : [...prev.selectedClasses, classId],
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      startDate: "",
      endDate: "",
      selectedClasses: [],
    });
  };

  // Mock function to simulate adding exam
  const handleAddExam = async (data) => {
    try {
      let addedExam = await createExamination(data);
      if (addedExam) {
        await fetchExams();
        toast.success("Examination created successfully!");
      }
    } catch (error) {
      console.error("Error adding exam:", error);
      toast.error("Failed to create examination");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.startDate ||
      !formData.endDate ||
      formData.selectedClasses.length === 0
    ) {
      toast.error(
        "Please fill in all required fields and select at least one class"
      );
      return;
    }

    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast.error("End date must be after start date");
      return;
    }

    setLoading(true);

    try {
      const classes = classList
        .filter((cls) => formData.selectedClasses.includes(cls._id))
        .map((cls) => cls._id);

      const data = {
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        classes,
      };
      console.log("Submitting data:", data);
      await handleAddExam(data);

      resetForm();
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Operation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      let isDel = await deleteExaminationById(id);
      if (isDel) {
        await fetchExams();
        toast.success("Examination deleted successfully!");
      }
    } catch (error) {
      console.error("Error deleting exam:", error);
      toast.error("Failed to delete examination");
    } finally {
      setLoading(false);
    }
  };

  // Handle view details
  const handleViewDetails = (examId) => {
    navigate(`/school/examinations/${examId}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Show loading state
  if (loading && exams.length === 0 && classList.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm rounded-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                    Examination Management
                  </h1>
                  <p className="text-xs text-gray-500">
                    Create and manage examinations
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="px-3 py-1">
                  {exams.length} Total Exams
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Form */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-red-700" />
                  Add New Examination
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Examination Name */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Examination Name <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      type="text"
                      placeholder="Enter examination name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="border-gray-300"
                      required
                    />
                  </div>

                  {/* Start Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Start Date <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        handleInputChange("startDate", e.target.value)
                      }
                      className="border-gray-300"
                      required
                    />
                  </div>

                  {/* End Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      End Date <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        handleInputChange("endDate", e.target.value)
                      }
                      className="border-gray-300"
                      required
                    />
                  </div>

                  {/* Classes Selection */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Select Classes <span className="text-red-700">*</span>
                    </Label>
                    <div className="border border-gray-300 rounded-lg p-4 space-y-3 max-h-60 overflow-y-auto bg-gray-50">
                      {classList.length > 0 ? (
                        classList.map((cls) => (
                          <div
                            key={cls._id}
                            className="flex items-center space-x-3"
                          >
                            <Checkbox
                              id={`class-${cls._id}`}
                              checked={formData.selectedClasses.includes(
                                cls._id
                              )}
                              onCheckedChange={() => handleClassToggle(cls._id)}
                              className="data-[state=checked]:bg-red-700 data-[state=checked]:border-red-700"
                            />
                            <Label
                              htmlFor={`class-${cls._id}`}
                              className="text-sm font-medium cursor-pointer"
                            >
                              {cls.className}
                            </Label>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-4">
                          No classes available
                        </p>
                      )}
                    </div>
                    {formData.selectedClasses.length > 0 && (
                      <p className="text-xs text-gray-500">
                        {formData.selectedClasses.length} class(es) selected
                      </p>
                    )}
                  </div>
                  <div className="p-2 text-sm text-red-700 bg-red-50 rounded-lg border-red-700 border">
                    <b>Note:</b> You can not edit an exam once it has been
                    created. Please ensure all details are correct before
                    submitting.
                  </div>

                  {/* Form Actions */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-red-700 hover:bg-red-800"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Adding...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Add Exam
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Examinations Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-red-700" />
                  All Examinations
                </CardTitle>
              </CardHeader>
              <CardContent className="px-3">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold text-gray-700">
                          Name
                        </TableHead>
                        <TableHead className="font-semibold text-gray-700">
                          Start Date
                        </TableHead>
                        <TableHead className="font-semibold text-gray-700">
                          End Date
                        </TableHead>
                        <TableHead className="font-semibold text-gray-700">
                          Classes
                        </TableHead>
                        <TableHead className="font-semibold text-gray-700 text-center">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {exams.length > 0 ? (
                        exams.map((exam) => (
                          <TableRow
                            key={exam._id}
                            className="hover:bg-gray-50 border-b border-gray-100"
                          >
                            <TableCell className="font-medium text-gray-900">
                              {exam.name}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="h-4 w-4" />
                                {formatDate(exam.startDate)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="h-4 w-4" />
                                {formatDate(exam.endDate)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                <Badge
                                  variant="secondary"
                                  className="bg-blue-100 text-blue-800"
                                >
                                  {exam.classes?.length > 0 &&
                                  exam.classes?.length === 1
                                    ? `${exam.classes?.length} class`
                                    : `${exam.classes?.length} classes`}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleViewDetails(exam._id)}
                                  className="border-gray-300"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-300 text-red-700 hover:bg-red-50"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>
                                        Delete Examination
                                      </AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete "
                                        {exam.name}"? This action cannot be
                                        undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>
                                        Cancel
                                      </AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleDelete(exam._id)}
                                        className="bg-red-700 hover:bg-red-800"
                                      >
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={5}
                            className="text-center py-8 text-gray-500"
                          >
                            No examinations found. Add your first examination
                            using the form.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminExaminations;
