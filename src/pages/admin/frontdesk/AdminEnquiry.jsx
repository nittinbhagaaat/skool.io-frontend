/* eslint-disable no-unused-vars */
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
import { ArrowLeft, Edit, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  getAllEnquiries,
  createEnquiry,
  updateEnquiryById,
  deleteEnquiryById,
} from "@/services/enquiry.service";
import { getAllSessions } from "@/services/session.service";
import { getAllClasses } from "@/services/class.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import EnquiryHeader from "@/components/admin/frontdesk/enquiry/EnquiryHeader";

const initialFormState = {
  studentName: "",
  forClass: "",
  dob: "",
  gender: "",
  religion: "",
  category: "",
  status: "",
  guardianName: "",
  relationToGuardian: "",
  phone: "",
  address: "",
};

export default function AdminEnquiry() {
  const [sessions, setSessions] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [enquiries, setEnquiries] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingEnquiry, setDeletingEnquiry] = useState(null);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const data = await getAllEnquiries();
      setEnquiries(data || []);
    } catch (error) {
      setEnquiries([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data || []);
    } catch (error) {
      setSessions([]);
    }
  };

  const fetchClasses = async () => {
    try {
      const data = await getAllClasses();
      setClasses(data || []);
    } catch (error) {
      setClasses([]);
    }
  };

  useEffect(() => {
    fetchEnquiries();
    fetchSessions();
    fetchClasses();
  }, []);

  const filteredEnquiries =
    sessionFilter === "ALL"
      ? enquiries
      : enquiries.filter((e) => e.session === sessionFilter);

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName || !form.forClass || !form.dob || !form.address) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (isEditing) {
        await updateEnquiryById(editingId, form);
        toast.success("Enquiry updated successfully");
      } else {
        await createEnquiry(form);
        toast.success("Enquiry added successfully");
      }
      fetchEnquiries();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (enquiry) => {
    setForm({
      ...initialFormState,
      ...enquiry,
      dob: enquiry.dob ? enquiry.dob.slice(0, 10) : "",
      forClass: enquiry.forClass?._id || enquiry.forClass || "",
    });
    setIsEditing(true);
    setEditingId(enquiry._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDeleteClick = (enquiry) => {
    setDeletingEnquiry(enquiry);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEnquiry) return;
    try {
      await deleteEnquiryById(deletingEnquiry._id);
      toast.success("Enquiry deleted successfully");
      setIsDeleteOpen(false);
      setDeletingEnquiry(null);
      fetchEnquiries();
    } catch (error) {
      console.error("Failed to delete enquiry");
      toast.error("Failed to delete enquiry");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <EnquiryHeader />

        {/* Form Card */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                {isEditing ? (
                  <>
                    <Edit className="h-5 w-5 text-blue-600" />
                    Edit Enquiry
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5 text-green-600" />
                    Add New Enquiry
                  </>
                )}
              </h2>
              {isEditing && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleReset}
                  className="text-gray-600"
                >
                  Clear Form
                </Button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Grid Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Student Name */}
                <div className="space-y-2">
                  <Label htmlFor="studentName">
                    Student Name <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="studentName"
                    value={form.studentName}
                    onChange={(e) =>
                      handleFormChange("studentName", e.target.value)
                    }
                    placeholder="Enter student name"
                  />
                </div>

                {/* Class For */}
                <div className="space-y-2">
                  <Label htmlFor="forClass">
                    Class For <span className="text-red-600">*</span>
                  </Label>
                  <Select
                    value={form.forClass}
                    onValueChange={(v) => handleFormChange("forClass", v)}
                  >
                    <SelectTrigger id="forClass">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date of Birth */}
                <div className="space-y-2">
                  <Label htmlFor="dob">
                    Date of Birth <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="dob"
                    type="date"
                    value={form.dob}
                    onChange={(e) => handleFormChange("dob", e.target.value)}
                  />
                </div>

                {/* Gender */}
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={form.gender}
                    onValueChange={(v) => handleFormChange("gender", v)}
                  >
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={form.status}
                    onValueChange={(v) => handleFormChange("status", v)}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="live">Live</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Religion */}
                <div className="space-y-2">
                  <Label htmlFor="religion">Religion</Label>
                  <Input
                    id="religion"
                    value={form.religion}
                    onChange={(e) =>
                      handleFormChange("religion", e.target.value)
                    }
                    placeholder="Enter religion"
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={form.category}
                    onChange={(e) =>
                      handleFormChange("category", e.target.value)
                    }
                    placeholder="Enter category"
                  />
                </div>

                {/* Guardian Name */}
                <div className="space-y-2">
                  <Label htmlFor="guardianName">Guardian Name</Label>
                  <Input
                    id="guardianName"
                    value={form.guardianName}
                    onChange={(e) =>
                      handleFormChange("guardianName", e.target.value)
                    }
                    placeholder="Enter guardian name"
                  />
                </div>

                {/* Relation */}
                <div className="space-y-2">
                  <Label htmlFor="relationToGuardian">Relation</Label>
                  <Input
                    id="relationToGuardian"
                    value={form.relationToGuardian}
                    onChange={(e) =>
                      handleFormChange("relationToGuardian", e.target.value)
                    }
                    placeholder="Father, Mother, etc."
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleFormChange("phone", e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>

                {/* Address - Full Width */}
                <div className="space-y-2 md:col-span-2 lg:col-span-3">
                  <Label htmlFor="address">
                    Address <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="address"
                    value={form.address}
                    onChange={(e) =>
                      handleFormChange("address", e.target.value)
                    }
                    placeholder="Enter full address"
                  />
                </div>
              </div>

              {/* Action Buttons - Fixed Layout */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  className="bg-red-700 hover:bg-red-800 flex items-center justify-center gap-2"
                  disabled={loading}
                >
                  {isEditing ? (
                    <>
                      <Edit className="h-4 w-4" />
                      Update Enquiry
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Add Enquiry
                    </>
                  )}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Table Card */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Enquiries Log ({filteredEnquiries.length})
              </h2>
              <Select value={sessionFilter} onValueChange={setSessionFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="All Sessions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Sessions</SelectItem>
                  {sessions.map((session) => (
                    <SelectItem key={session?._id} value={session?.session}>
                      {session?.session}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="overflow-x-auto rounded-lg border">
              {loading ? (
                <div className="p-12 flex justify-center">
                  <LoadingComponent />
                </div>
              ) : (
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>DOB</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Guardian</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Address</TableHead>
                      <TableHead>Session</TableHead>
                      <TableHead className="text-right w-32">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEnquiries.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={11}
                          className="h-32 text-center text-gray-400"
                        >
                          No enquiries found for this session.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredEnquiries.map((e, idx) => (
                        <TableRow key={e._id} className="hover:bg-gray-50/50">
                          <TableCell className="font-mono text-sm">
                            {idx + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {e.studentName}
                          </TableCell>
                          <TableCell>{e.forClass?.className || "-"}</TableCell>
                          <TableCell className="text-sm">
                            {e.dob
                              ? new Date(e.dob).toLocaleDateString("en-IN")
                              : "-"}
                          </TableCell>
                          <TableCell className="capitalize">
                            {e.gender || "-"}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                e.status === "live"
                                  ? "bg-green-100 text-green-700"
                                  : e.status === "closed"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {e.status || "-"}
                            </span>
                          </TableCell>
                          <TableCell>{e.guardianName || "-"}</TableCell>
                          <TableCell>{e.phone || "-"}</TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {e.address || "-"}
                          </TableCell>
                          <TableCell>{e.session || "-"}</TableCell>
                          <TableCell className="text-right space-x-1">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(e)}
                              className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:bg-blue-50"
                              title="Edit"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteClick(e)}
                              className="h-8 w-8 p-0 border-red-200 text-red-600 hover:bg-red-50"
                              title="Delete"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Delete Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Enquiry?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the enquiry for{" "}
                <span className="font-semibold text-gray-900">
                  "{deletingEnquiry?.studentName}"
                </span>
                . This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Enquiry
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
