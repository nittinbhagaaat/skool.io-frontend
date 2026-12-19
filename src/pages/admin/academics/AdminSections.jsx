import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import {
  getAllSections,
  createSection,
  updateSection,
  deleteSection,
} from "@/services/section.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminSectionsHeader from "@/components/admin/academics/AdminSectionsHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";
import Modal from "@/components/common/Modal";

export default function AdminSections() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState(null);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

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

  const handleOpenAddModal = () => {
    setFormData({ name: "", description: "" });
    setEditingSection(null);
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setFormData({ name: "", description: "" });
    setEditingSection(null);
  };

  // Handle create/update section
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Section name is required");
      return;
    }

    setSubmitting(true);
    try {
      if (editingSection) {
        await updateSection(editingSection._id, formData);
      } else {
        await createSection(formData);
      }

      handleCloseModal();
      fetchSections();
    } catch (error) {
      console.error("Error saving section:", error);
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
    setIsFormModalOpen(true);
  };

  // Handle delete section
  const handleDelete = async () => {
    if (!sectionToDelete) return;

    try {
      await deleteSection(sectionToDelete._id);
      setDeleteDialogOpen(false);
      setSectionToDelete(null);
      fetchSections();
    } catch (error) {
      console.error("Error deleting section:", error);
    }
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminSectionsHeader sectionsLength={sections?.length} />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Academic Sections</h2>
            <p className="text-xs text-gray-500">Define and manage class division sections.</p>
          </div>

          {canAdd && (
            <Button
              onClick={handleOpenAddModal}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Add Section
            </Button>
          )}
        </div>

        {/* FULL WIDTH SECTIONS TABLE */}
        <DataTable
          title="All Sections"
          titleIcon={<Layers className="h-4 w-4 text-red-700" />}
          headerBadge={`${sections.length} Sections`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "name",
              label: "Section Name",
              render: (section) => (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                    <Layers className="h-3.5 w-3.5 text-red-700" />
                  </div>
                  <span className="font-bold text-sm text-gray-900">Section {section.name}</span>
                </div>
              ),
            },
            {
              key: "description",
              label: "Description",
              className: "text-xs text-gray-600 font-medium",
              render: (section) => section.description || "-",
            },
            {
              key: "status",
              label: "Status",
              render: () => (
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                  Active
                </Badge>
              ),
            },
            {
              key: "createdAt",
              label: "Created Date",
              className: "text-xs text-gray-500 font-medium",
              render: (section) => formatDate(section.createdAt),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right space-x-1",
              render: (section) => (
                <div className="flex items-center justify-end gap-1.5">
                  {canEdit && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(section)}
                      className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      <Edit2 className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSectionToDelete(section);
                        setDeleteDialogOpen(true);
                      }}
                      className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      Delete
                    </Button>
                  )}
                </div>
              ),
            },
          ]}
          data={sections}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No sections found."
          emptyIcon={<Layers className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* SECTION FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={editingSection ? "Edit Section" : "Add New Section"}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs font-bold text-gray-800">
                Section Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., A, B, C"
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description" className="text-xs font-bold text-gray-800">
                Description (Optional)
              </Label>
              <Input
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description"
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting || !formData.name.trim()}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                <Save className="h-4 w-4 mr-1.5" />
                {submitting
                  ? "Saving..."
                  : editingSection
                  ? "Update Section"
                  : "Create Section"}
              </Button>
            </div>
          </form>
        </Modal>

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
