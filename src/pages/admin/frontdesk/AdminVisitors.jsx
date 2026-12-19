/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Edit,
  Phone,
  Trash2,
  Eye,
  Search,
  Plus,
  X,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import {
  createVisitor,
  updateVisitorById,
  deleteVisitorById,
  getAllVisitors,
} from "@/services/visitor.service";
import { getAllSessions } from "@/services/session.service";
import VisitorInfoModal from "@/components/admin/frontdesk/visitors/VisitorInfoModal";
import DataTable from "@/components/common/DataTable";
import VisitorHeader from "@/components/admin/frontdesk/visitors/VisitorHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import Modal from "@/components/common/Modal";
import { getPrimaryColor } from "@/theme";


const todayStr = new Date().toISOString().slice(0, 10);

const initialFormState = {
  name: "",
  occupation: "",
  contact: "",
  date: todayStr,
  inTime: "",
  outTime: "",
  purpose: "",
  session: "",
};

export default function AdminVisitors() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [sessions, setSessions] = useState([]);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [visitors, setVisitors] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("frontdesk");

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingVisitor, setDeletingVisitor] = useState(null);

  // Visitor Info Modal state
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Search debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch visitors with pagination
  const fetchVisitors = async () => {
    setLoading(true);
    try {
      const response = await getAllVisitors(
        currentPage,
        itemsPerPage,
        sessionFilter,
        debouncedSearch
      );
      setVisitors(response.data || []);
      setTotalPages(response.pagination?.totalPages || 1);
      setTotalItems(response.pagination?.totalItems || 0);
    } catch (error) {
      console.error("Error fetching visitors:", error);
      setVisitors([]);
      setTotalPages(1);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      setSessions([]);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, [currentPage, sessionFilter, debouncedSearch]);

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleSessionFilterChange = (value) => {
    setSessionFilter(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleOpenAddModal = () => {
    setForm({ ...initialFormState, date: new Date().toISOString().slice(0, 10) });
    setIsEditing(false);
    setEditingId(null);
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.occupation ||
      !form.contact ||
      !form.date ||
      !form.inTime ||
      !form.purpose
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (isEditing && editingId) {
        await updateVisitorById(editingId, form);
      } else {
        const success = await createVisitor(form);
        if (success) {
          setCurrentPage(1);
        }
      }
      fetchVisitors();
      handleCloseFormModal();
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  const handleEdit = (visitor) => {
    setForm({
      name: visitor.name || "",
      occupation: visitor.occupation || "",
      contact: visitor.contact || "",
      date: visitor.date ? visitor.date.slice(0, 10) : todayStr,
      inTime: visitor.inTime || "",
      outTime: visitor.outTime || "",
      purpose: visitor.purpose || "",
      session: visitor.session || "",
    });
    setIsEditing(true);
    setEditingId(visitor._id);
    setIsFormModalOpen(true);
  };

  const handleDeleteClick = (visitor) => {
    setDeletingVisitor(visitor);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingVisitor?._id) return;

    try {
      const success = await deleteVisitorById(deletingVisitor._id);
      if (success) {
        toast.success("Visitor deleted successfully");
        setIsDeleteOpen(false);
        setDeletingVisitor(null);
        if (visitors.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        } else {
          fetchVisitors();
        }
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete visitor");
    }
  };

  const handleCall = (contact) => {
    if (contact) {
      window.location.href = `tel:${contact}`;
    } else {
      toast.error("No contact number available");
    }
  };

  const handleViewInfo = (visitor) => {
    setSelectedVisitor(visitor);
    setIsInfoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <VisitorHeader totalItems={totalItems} />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Visitor Records</h2>
            <p className="text-xs text-gray-500">Track and manage campus visitor check-ins.</p>
          </div>

          {canAdd && (
            <Button
              onClick={handleOpenAddModal}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Add Visitor
            </Button>
          )}
        </div>

        {/* FULL WIDTH VISITOR TABLE */}
        <DataTable
          title={`Visitor Log (${totalItems.toLocaleString()})`}
          headerActions={
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search visitors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>

              <Select
                value={sessionFilter}
                onValueChange={handleSessionFilterChange}
              >
                <SelectTrigger className="w-[150px] h-9 text-xs bg-white border-gray-200">
                  <SelectValue placeholder="All Sessions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Sessions</SelectItem>
                  {sessions.map((session) => (
                    <SelectItem
                      key={session?._id || session.id}
                      value={session?.session || ""}
                    >
                      {session?.session || "Unknown"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          }
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </span>
              ),
            },
            {
              key: "name",
              label: "Name",
              className: "font-semibold text-sm text-gray-900",
            },
            {
              key: "occupation",
              label: "Occupation",
              className: "text-xs text-gray-700 font-medium",
              render: (row) => row.occupation || "-",
            },
            {
              key: "contact",
              label: "Contact",
              render: (row) =>
                row?.contact ? (
                  <button
                    type="button"
                    onClick={() => handleCall(row.contact)}
                    className="flex gap-1 items-center text-xs bg-red-100 hover:bg-red-200 px-3 py-1 rounded-full transition-all duration-200 text-red-800 hover:text-red-900 font-medium"
                  >
                    <Phone className="h-3 w-3" />
                    {row.contact}
                  </button>
                ) : (
                  <span className="text-xs text-gray-500">No Contact</span>
                ),
            },
            {
              key: "date",
              label: "Date",
              className: "text-xs text-gray-600 font-medium",
              render: (row) =>
                row.date ? new Date(row.date).toLocaleDateString("en-IN") : "-",
            },
            {
              key: "inTime",
              label: "In Time",
              className: "text-xs font-mono",
              render: (row) => (
                <span className={row.inTime ? "" : "text-red-600 font-semibold"}>
                  {row.inTime || "Pending"}
                </span>
              ),
            },
            {
              key: "outTime",
              label: "Out Time",
              className: "text-xs font-mono",
              render: (row) => (
                <span className={row.outTime ? "" : "text-red-600 font-semibold"}>
                  {row.outTime || "Pending"}
                </span>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-32 text-right",
              className: "text-right space-x-1",
              render: (row) => (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleViewInfo(row)}
                    className="h-8 w-8 p-0 border-green-200 text-green-700 hover:bg-green-50"
                    title="View Details"
                  >
                    <Eye className="h-3 w-3" />
                  </Button>
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(row)}
                      className="h-8 w-8 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
                      title="Edit"
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteClick(row)}
                      className="h-8 w-8 p-0 border-red-200 text-red-700 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </>
              ),
            },
          ]}
          data={visitors}
          isLoading={loading}
          emptyMessage={
            debouncedSearch
              ? "No visitors match your search criteria"
              : sessionFilter !== "ALL"
              ? "No visitors for this session"
              : "No visitors recorded yet"
          }
          pagination={{
            currentPage,
            totalPages,
            totalRecords: totalItems,
            limit: itemsPerPage,
            onPageChange: handlePageChange,
          }}
          cardWrapper={true}
        />

        {/* ADD / EDIT VISITOR FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseFormModal}
          title={isEditing ? "Edit Visitor" : "Add Visitor"}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="visitorName" className="text-xs font-bold text-gray-800">
                  Visitor Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="visitorName"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                  placeholder="Enter visitor name"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="occupation" className="text-xs font-bold text-gray-800">
                  Occupation <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="occupation"
                  type="text"
                  value={form.occupation}
                  onChange={(e) => handleFormChange("occupation", e.target.value)}
                  placeholder="Enter occupation"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="contact" className="text-xs font-bold text-gray-800">
                  Contact <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="contact"
                  type="tel"
                  value={form.contact}
                  onChange={(e) => handleFormChange("contact", e.target.value)}
                  placeholder="Enter phone number"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="visitorDate" className="text-xs font-bold text-gray-800">
                  Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="visitorDate"
                  type="date"
                  value={form.date}
                  onChange={(e) => handleFormChange("date", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="inTime" className="text-xs font-bold text-gray-800">
                  In Time <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="inTime"
                  type="time"
                  value={form.inTime}
                  onChange={(e) => handleFormChange("inTime", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="outTime" className="text-xs font-bold text-gray-800">
                  Out Time
                </Label>
                <Input
                  id="outTime"
                  type="time"
                  value={form.outTime}
                  onChange={(e) => handleFormChange("outTime", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <Label htmlFor="purpose" className="text-xs font-bold text-gray-800">
                  Purpose of Visit <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="purpose"
                  type="text"
                  value={form.purpose}
                  onChange={(e) => handleFormChange("purpose", e.target.value)}
                  placeholder="Enter purpose of visit"
                  className="h-9 text-xs border-gray-300"
                />
              </div>
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseFormModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Close
              </Button>
              <Button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {isEditing ? "Update Visitor" : "Add Visitor"}
              </Button>
            </div>
          </form>
        </Modal>


        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Delete</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete visitor{" "}
                <span className="font-semibold text-red-700">
                  "{deletingVisitor?.name}"
                </span>
                ? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Visitor
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Visitor Info Modal */}
        <VisitorInfoModal
          visitor={selectedVisitor}
          isOpen={isInfoModalOpen}
          onClose={() => {
            setIsInfoModalOpen(false);
            setSelectedVisitor(null);
          }}
        />
      </div>
    </div>
  );
}
