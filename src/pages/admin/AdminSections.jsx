import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Users,
  Layers,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import {
  getAllSections,
  createSection,
  updateSection,
  deleteSection,
} from "@/services/section.service";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminSections() {
  const navigate = useNavigate();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Fetch sections
  const fetchSections = async () => {
    try {
      setLoading(true);
      const data = await getAllSections();
      setSections(data || []);
    } catch (error) {
      console.error("Error fetching sections:", error);
      toast.error("Failed to load sections");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle create/update section
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error("Section name is required");
      return;
    }

    setSubmitting(true);
    try {
      if (editingSection) {
        // Update section
        await updateSection(editingSection._id, formData);
        toast.success("Section updated successfully");
      } else {
        // Create section
        await createSection(formData);
        toast.success("Section created successfully");
      }

      // Reset form and fetch updated list
      resetForm();
      fetchSections();
    } catch (error) {
      console.error("Error saving section:", error);
      toast.error(error.response?.data?.message || "Failed to save section");
    } finally {
      setSubmitting(false);
    }
  };

  // Handle edit section
  const handleEdit = (section) => {
    setEditingSection(section);
    setFormData({
      name: section.name,
      description: section.description || "",
    });
  };

  // Handle delete section
  const handleDelete = async () => {
    if (!sectionToDelete) return;

    try {
      await deleteSection(sectionToDelete._id);
      toast.success("Section deleted successfully");
      setDeleteDialogOpen(false);
      setSectionToDelete(null);
      fetchSections();
    } catch (error) {
      console.error("Error deleting section:", error);
      toast.error(error.response?.data?.message || "Failed to delete section");
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: "", description: "" });
    setEditingSection(null);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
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
                    Section Management
                  </h1>
                  <p className="text-xs text-gray-500">
                    Create and manage class sections
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={fetchSections}
                  className="hover:bg-gray-50 flex-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Badge variant={"primary"} className={"bg-red-400 text-white"}>{sections.length} section(s)</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Form on Left, Sections on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Create/Edit Form */}
          <div className="lg:col-span-1 p-0">
            <Card className="shadow-md border-0 sticky top-6 p-0 overflow-hidden pb-6">
              <CardHeader className="border-b bg-linear-to-r from-red-50 to-orange-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Plus className="h-5 w-5 text-red-700" />
                  {editingSection ? "Edit Section" : "Create New Section"}
                </CardTitle>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                  {/* Section Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Section Name <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., A, B, C"
                      required
                      className="focus:border-red-400"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Input
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Brief description"
                      className="focus:border-red-400"
                    />
                  </div>

                  {editingSection && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-xs text-blue-900">
                        <span className="font-semibold">Editing:</span>{" "}
                        {editingSection.name}
                      </p>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex gap-2 justify-end border-t mt-4">
                  {editingSection && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetForm}
                      disabled={submitting}
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-red-700 hover:bg-red-800"
                  >
                    <Save className="h-4 w-4" />
                    {submitting
                      ? "Saving..."
                      : editingSection
                      ? "Update Section"
                      : "Create Section"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>

          {/* Right: Sections List */}
          <div className="lg:col-span-2">
            {sections.length > 0 ? (
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                {sections?.map((section) => (
                  <Card
                    key={section._id}
                    className="border-gray-200 hover:shadow-lg transition-all p-0"
                  >
                    <CardHeader className="pt-6">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-red-700 font-semibold flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                            <Layers className="h-5 w-5 text-red-700" />
                          </div>
                          Section {section.name}
                        </CardTitle>
                        <Badge
                          variant="secondary"
                          className="bg-blue-100 text-blue-800"
                        >
                          Active
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="pb-3">
                      {section.description && (
                        <p className="text-sm text-gray-600 mb-3">
                          {section.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>Created: {formatDate(section.createdAt)}</span>
                      </div>
                    </CardContent>

                    <CardFooter className="p-3 border-t flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(section)}
                        className="border-blue-300 text-blue-700 hover:bg-blue-50"
                      >
                        <Edit2 className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSectionToDelete(section);
                          setDeleteDialogOpen(true);
                        }}
                        className="border-red-300 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <Layers className="h-20 w-20 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Sections Created
                </h3>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  Get started by creating your first section using the form on
                  the left.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Section</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete section "{sectionToDelete?.name}
                "? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setDeleteDialogOpen(false);
                  setSectionToDelete(null);
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Section
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
