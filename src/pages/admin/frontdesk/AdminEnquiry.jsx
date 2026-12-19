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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Edit, Trash2, Plus, UserPlus, FileText, X } from "lucide-react";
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
import DataTable from "@/components/common/DataTable";
import EnquiryHeader from "@/components/admin/frontdesk/enquiry/EnquiryHeader";
import { useTheme } from "@/context/ThemeProvider";
import Modal from "@/components/common/Modal";
import { getPrimaryColor } from "@/theme";



const todayStr = new Date().toISOString().slice(0, 10);

const initialFormState = {
  studentName: "",
  forClass: "",
  dob: "",
  enquiryDate: todayStr,
  session: "",
  fatherName: "",
  fatherPhone: "",
  motherName: "",
  motherPhone: "",
  previousSchool: "",
  previousClass: "",
  address: "",
  referredBy: "",
  remark: "",
  gender: "",
  status: "live",
};

export default function AdminEnquiry() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);
  const [sessions, setSessions] = useState([]);

  const [classes, setClasses] = useState([]);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [enquiries, setEnquiries] = useState([]);
  
  // Modal & Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Delete dialog state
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

  const handleOpenAddModal = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName || !form.fatherPhone || !form.address) {
      toast.error("Please fill all required fields (Student Name, Father Mobile, Address)");
      return;
    }

    try {
      const payload = {
        ...form,
        phone: form.fatherPhone,
        guardianName: form.fatherName || form.studentName,
      };

      if (isEditing) {
        await updateEnquiryById(editingId, payload);
        toast.success("Enquiry updated successfully");
      } else {
        await createEnquiry(payload);
        toast.success("Admission enquiry added successfully");
      }
      fetchEnquiries();
      handleCloseModal();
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
      enquiryDate: enquiry.enquiryDate ? enquiry.enquiryDate.slice(0, 10) : todayStr,
      forClass: enquiry.forClass?._id || enquiry.forClass || "",
      fatherPhone: enquiry.fatherPhone || enquiry.phone || "",
      fatherName: enquiry.fatherName || enquiry.guardianName || "",
    });
    setIsEditing(true);
    setEditingId(enquiry._id);
    setIsModalOpen(true);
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

  const handleConvertToAdmission = (enquiry) => {
    navigate("/school/frontdesk/admission", { state: { enquiryData: enquiry } });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <EnquiryHeader />

        {/* HEADER ACTIONS BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Admission Enquiries</h2>
            <p className="text-xs text-gray-500">Manage all student admission enquiries.</p>
          </div>

          <Button
            onClick={handleOpenAddModal}
            style={{ backgroundColor: primaryColor }}
            className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Add Admission Enquiry
          </Button>

        </div>

        {/* TABLE CARD */}
        <DataTable
          title={`Enquiries Log (${filteredEnquiries.length})`}
          headerActions={
            <Select value={sessionFilter} onValueChange={setSessionFilter}>
              <SelectTrigger className="w-[160px] h-9 text-xs bg-white border-gray-200">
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
          }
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
              key: "studentName",
              label: "Student Name",
              className: "font-semibold text-sm text-gray-900",
            },
            {
              key: "forClass",
              label: "Class Seeking",
              render: (row) => row.forClass?.className || row.forClass || "-",
            },
            {
              key: "dob",
              label: "DOB",
              className: "text-xs text-gray-600 font-medium",
              render: (row) =>
                row.dob ? new Date(row.dob).toLocaleDateString("en-IN") : "-",
            },
            {
              key: "fatherName",
              label: "Father Name",
              className: "text-xs text-gray-700",
              render: (row) => row.fatherName || row.guardianName || "-",
            },
            {
              key: "fatherPhone",
              label: "Father Mobile",
              className: "text-xs text-gray-700 font-mono",
              render: (row) => row.fatherPhone || row.phone || "-",
            },
            {
              key: "session",
              label: "Session",
              className: "text-xs text-gray-600 font-medium",
              render: (row) => row.session || "-",
            },
            {
              key: "pipelineAction",
              label: "Pipeline",
              headerClassName: "text-center",
              className: "text-center",
              render: (row) => (
                <Button
                  size="sm"
                  onClick={() => handleConvertToAdmission(row)}
                  className="h-7 text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1 font-semibold shadow-xs"
                  title="Auto-fill and create Student Admission from this Enquiry"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Add Admission
                </Button>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-24 text-right",
              className: "text-right space-x-1",
              render: (row) => (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(row)}
                    className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:bg-blue-50"
                    title="Edit"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteClick(row)}
                    className="h-8 w-8 p-0 border-red-200 text-red-600 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </>
              ),
            },
          ]}
          data={filteredEnquiries}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No admission enquiries found"
          cardWrapper={true}
        />

        {/* MODAL POPUP FOR ADD / EDIT ADMISSION ENQUIRY */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Admission Enquiry" : "Admission Enquiry"}
          maxWidth="max-w-4xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Student Name */}
              <div className="space-y-1">
                <Label htmlFor="studentName" className="text-xs font-bold text-gray-800">
                  Student Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="studentName"
                  value={form.studentName}
                  onChange={(e) => handleFormChange("studentName", e.target.value)}
                  placeholder="Student Name"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* D.O.B */}
              <div className="space-y-1">
                <Label htmlFor="dob" className="text-xs font-bold text-gray-800">
                  D.O.B <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dob"
                  type="date"
                  value={form.dob}
                  onChange={(e) => handleFormChange("dob", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Date */}
              <div className="space-y-1">
                <Label htmlFor="enquiryDate" className="text-xs font-bold text-gray-800">
                  Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="enquiryDate"
                  type="date"
                  value={form.enquiryDate}
                  onChange={(e) => handleFormChange("enquiryDate", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Admission Seeking */}
              <div className="space-y-1">
                <Label htmlFor="forClass" className="text-xs font-bold text-gray-800">
                  Admission Seeking <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={form.forClass}
                  onValueChange={(v) => handleFormChange("forClass", v)}
                >
                  <SelectTrigger id="forClass" className="h-9 text-xs border-gray-300">
                    <SelectValue placeholder="Select Class" />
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

              {/* Admission Session */}
              <div className="space-y-1">
                <Label htmlFor="session" className="text-xs font-bold text-gray-800">
                  Admission Session <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={form.session}
                  onValueChange={(v) => handleFormChange("session", v)}
                >
                  <SelectTrigger id="session" className="h-9 text-xs border-gray-300">
                    <SelectValue placeholder="Select Year" />
                  </SelectTrigger>
                  <SelectContent>
                    {sessions.map((sess) => (
                      <SelectItem key={sess._id} value={sess.session}>
                        {sess.session}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Father Name */}
              <div className="space-y-1">
                <Label htmlFor="fatherName" className="text-xs font-bold text-gray-800">
                  Father Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fatherName"
                  value={form.fatherName}
                  onChange={(e) => handleFormChange("fatherName", e.target.value)}
                  placeholder="Father Name"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Father Mobile No */}
              <div className="space-y-1">
                <Label htmlFor="fatherPhone" className="text-xs font-bold text-gray-800">
                  Father Mobile No. <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fatherPhone"
                  type="tel"
                  value={form.fatherPhone}
                  onChange={(e) => handleFormChange("fatherPhone", e.target.value)}
                  placeholder="Father Mobile No."
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Mother Name */}
              <div className="space-y-1">
                <Label htmlFor="motherName" className="text-xs font-bold text-gray-800">
                  Mother Name
                </Label>
                <Input
                  id="motherName"
                  value={form.motherName}
                  onChange={(e) => handleFormChange("motherName", e.target.value)}
                  placeholder="Mother Name"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Mother Mobile No */}
              <div className="space-y-1">
                <Label htmlFor="motherPhone" className="text-xs font-bold text-gray-800">
                  Mother Mobile No.
                </Label>
                <Input
                  id="motherPhone"
                  type="tel"
                  value={form.motherPhone}
                  onChange={(e) => handleFormChange("motherPhone", e.target.value)}
                  placeholder="Mother Mobile No."
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Previous School */}
              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="previousSchool" className="text-xs font-bold text-gray-800">
                  Previous School
                </Label>
                <Input
                  id="previousSchool"
                  value={form.previousSchool}
                  onChange={(e) => handleFormChange("previousSchool", e.target.value)}
                  placeholder="Previous School"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Previous Class */}
              <div className="space-y-1">
                <Label htmlFor="previousClass" className="text-xs font-bold text-gray-800">
                  Previous Class
                </Label>
                <Input
                  id="previousClass"
                  value={form.previousClass}
                  onChange={(e) => handleFormChange("previousClass", e.target.value)}
                  placeholder="Previous Class"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Address */}
              <div className="space-y-1 md:col-span-3">
                <Label htmlFor="address" className="text-xs font-bold text-gray-800">
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="address"
                  value={form.address}
                  onChange={(e) => handleFormChange("address", e.target.value)}
                  placeholder="Address"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Referred By */}
              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="referredBy" className="text-xs font-bold text-gray-800">
                  Referred By
                </Label>
                <Input
                  id="referredBy"
                  value={form.referredBy}
                  onChange={(e) => handleFormChange("referredBy", e.target.value)}
                  placeholder="Referred BY"
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              {/* Remark */}
              <div className="space-y-1">
                <Label htmlFor="remark" className="text-xs font-bold text-gray-800">
                  Remark
                </Label>
                <Input
                  id="remark"
                  value={form.remark}
                  onChange={(e) => handleFormChange("remark", e.target.value)}
                  placeholder="Remark"
                  className="h-9 text-xs border-gray-300"
                />
              </div>
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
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
                {isEditing ? "Update Admission Enquiry" : "Add Admission Enquiry"}
              </Button>
            </div>
          </form>
        </Modal>


        {/* DELETE DIALOG */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Admission Enquiry?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the admission enquiry for{" "}
                <span className="font-semibold text-gray-900">
                  "{deletingEnquiry?.studentName}"
                </span>
                .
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
