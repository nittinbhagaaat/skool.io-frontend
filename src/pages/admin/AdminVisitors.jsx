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
} from "@/components/ui/alert-dialog";
import {
  ArrowLeft,
  Edit,
  Phone,
  Trash2,
  Eye,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  createVisitor,
  updateVisitorById,
  deleteVisitorById,
  getAllVisitors,
} from "@/services/visitor.service";
import { getAllSessions } from "@/services/session.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import VisitorInfoModal from "@/components/admin/visitor/VisitorInfoModal";
import { VisitorPagination } from "@/components/admin/visitor/VisitorPagination";

const initialFormState = {
  name: "",
  occupation: "",
  contact: "",
  date: "",
  inTime: "",
  outTime: "",
  purpose: "",
  session: "",
};

export default function AdminVisitors() {
  const [sessions, setSessions] = useState([]);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [visitors, setVisitors] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingVisitor, setDeletingVisitor] = useState(null);

  // Modal state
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

  // Fetch visitors when pagination/filter/search changes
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
          setCurrentPage(1); // Go to first page after adding
        }
      }
      fetchVisitors();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  const handleEdit = (visitor) => {
    setForm({
      name: visitor.name || "",
      occupation: visitor.occupation || "",
      contact: visitor.contact || "",
      date: visitor.date ? visitor.date.slice(0, 10) : "",
      inTime: visitor.inTime || "",
      outTime: visitor.outTime || "",
      purpose: visitor.purpose || "",
      session: visitor.session || "",
    });
    setIsEditing(true);
    setEditingId(visitor._id);
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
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
        // Stay on same page or go to previous if last item deleted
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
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
                  Visitor Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Add and track visitors • Total: {totalItems.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  {isEditing ? "Edit Visitor" : "Add Visitor"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Visitor Name *</Label>
                    <Input
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFormChange("name", e.target.value)}
                      placeholder="Enter visitor name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Occupation *</Label>
                    <Input
                      type="text"
                      value={form.occupation}
                      onChange={(e) =>
                        handleFormChange("occupation", e.target.value)
                      }
                      placeholder="Enter occupation"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact *</Label>
                    <Input
                      type="tel"
                      value={form.contact}
                      onChange={(e) =>
                        handleFormChange("contact", e.target.value)
                      }
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={form.date}
                      onChange={(e) => handleFormChange("date", e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>In Time *</Label>
                      <Input
                        type="time"
                        value={form.inTime}
                        onChange={(e) =>
                          handleFormChange("inTime", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Out Time</Label>
                      <Input
                        type="time"
                        value={form.outTime}
                        onChange={(e) =>
                          handleFormChange("outTime", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Purpose *</Label>
                    <Input
                      type="text"
                      value={form.purpose}
                      onChange={(e) =>
                        handleFormChange("purpose", e.target.value)
                      }
                      placeholder="Enter purpose of visit"
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 flex-1 hover:bg-red-800 w-full"
                      disabled={loading}
                    >
                      {isEditing ? "Update Visitor" : "Add Visitor"}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full flex-1"
                        disabled={loading}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm p-0">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Visitor Log ({totalItems.toLocaleString()})
                  </h2>

                  <div className="flex gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 min-w-0">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                      <Input
                        placeholder="Search visitors by name, occupation, contact..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-full"
                      />
                    </div>

                    <Select
                      value={sessionFilter}
                      onValueChange={handleSessionFilterChange}
                    >
                      <SelectTrigger className="w-[180px]">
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
                </div>

                <div className="overflow-x-auto rounded-lg border">
                  {loading ? (
                    <div className="p-8 text-center">
                      <LoadingComponent />
                    </div>
                  ) : visitors.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      <p className="text-lg mb-2">No visitors found</p>
                      <p className="text-sm">
                        {debouncedSearch && "Try adjusting your search terms"}
                        {!debouncedSearch &&
                          sessionFilter !== "ALL" &&
                          "No visitors for this session"}
                        {!debouncedSearch &&
                          sessionFilter === "ALL" &&
                          "No visitors recorded yet"}
                      </p>
                    </div>
                  ) : (
                    <>
                      <Table>
                        <TableHeader className="bg-gray-50">
                          <TableRow>
                            <TableHead className="w-8">#</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="w-20">In Time</TableHead>
                            <TableHead className="w-20">Out Time</TableHead>
                            <TableHead className="w-32 text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {visitors.map((visitor, idx) => (
                            <TableRow
                              key={visitor._id}
                              className="hover:bg-gray-50/50"
                            >
                              <TableCell className="font-mono text-sm">
                                {(currentPage - 1) * itemsPerPage + idx + 1}
                              </TableCell>
                              <TableCell className="font-medium">
                                {visitor.name}
                              </TableCell>
                              <TableCell>
                                {visitor?.contact ? (
                                  <button
                                    onClick={() => handleCall(visitor.contact)}
                                    className="flex gap-1 items-center text-sm bg-red-100 hover:bg-red-200 px-3 py-1 rounded-full transition-all duration-200 text-red-800 hover:text-red-900 font-medium"
                                  >
                                    <Phone className="h-3 w-3" />
                                    {visitor.contact}
                                  </button>
                                ) : (
                                  <span className="text-sm text-gray-500">
                                    No Contact
                                  </span>
                                )}
                              </TableCell>
                              <TableCell className="text-sm">
                                {visitor.date
                                  ? new Date(visitor.date).toLocaleDateString(
                                      "en-IN"
                                    )
                                  : "-"}
                              </TableCell>
                              <TableCell
                                className={`text-sm font-mono ${
                                  visitor.inTime
                                    ? ""
                                    : "text-red-600 font-semibold"
                                }`}
                              >
                                {visitor.inTime || "Pending"}
                              </TableCell>
                              <TableCell
                                className={`text-sm font-mono ${
                                  visitor.outTime
                                    ? ""
                                    : "text-red-600 font-semibold"
                                }`}
                              >
                                {visitor.outTime || "Pending"}
                              </TableCell>
                              <TableCell className="text-right space-x-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleViewInfo(visitor)}
                                  className="h-8 w-8 p-0 border-green-200 text-green-700 hover:bg-green-50"
                                  title="View Details"
                                >
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(visitor)}
                                  className="h-8 w-8 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
                                  title="Edit"
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteClick(visitor)}
                                  className="h-8 w-8 p-0 border-red-200 text-red-700 hover:bg-red-50"
                                  title="Delete"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>

                      {/* Pagination */}
                      <div className="px-3 pb-3 mt-3">
                        <VisitorPagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          totalItems={totalItems}
                          itemsPerPage={itemsPerPage}
                          onPageChange={handlePageChange}
                        />
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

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
