/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useQueryParam } from "@/hooks/useSearchQueryState";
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
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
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
  Trash2,
  Download,
  Printer,
  Plus,
  Users,
  Calendar,
  FileText,
  MapPin,
  Loader,
  Search,
} from "lucide-react";
import { toast } from "sonner";

import {
  getAllTransferCertificates,
  createTransferCertificate,
  updateTransferCertificateById,
  deleteTransferCertificateById,
  generateTransferCertificateById,
  printTransferCertificateById,
} from "@/services/transferCertificate.service";

import { getStudentsByClass } from "@/services/student.service";
import { getAllClasses } from "@/services/class.service";
import { getAllSessions } from "@/services/session.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminTransferCertificateHeader from "@/components/admin/certificates/AdminTransferCertificateHeader";

const initialFormState = {
  classId: "ALL",
  student: "",
  dateOfIssue: "",
  reason: "",
  place: "",
};

export default function AdminTransferCertificate() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [printing, setPrinting] = useState(false);

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [filteredCertificates, setFilteredCertificates] = useState([]);

  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useQueryParam("search", "");

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingEntry, setDeletingEntry] = useState(null);

  const [sessionFilter, setSessionFilter] = useQueryParam("session", "ALL");

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    let result = certificates;
    if (sessionFilter !== "ALL") {
      result = result.filter((cert) => cert.session === sessionFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (cert) =>
          cert.student?.name?.toLowerCase().includes(q) ||
          cert.student?.admissionNumber?.toLowerCase().includes(q) ||
          cert.certificateNumber?.toLowerCase().includes(q) ||
          cert.reason?.toLowerCase().includes(q)
      );
    }
    setFilteredCertificates(result);
  }, [sessionFilter, searchQuery, certificates]);

  useEffect(() => {
    if (form.classId && form.classId !== "ALL") {
      fetchStudentsByClass(form.classId);
    } else {
      setStudents([]);
      if (!isEditing) {
        setForm((prev) => ({ ...prev, student: "" }));
      }
    }
  }, [form.classId, isEditing]);

  async function fetchAllData() {
    setLoading(true);
    try {
      const [clsData, sessData, certData] = await Promise.all([
        getAllClasses(),
        getAllSessions(),
        getAllTransferCertificates(),
      ]);
      setClasses(clsData || []);
      setSessions(sessData || []);
      setCertificates(certData || []);
      setFilteredCertificates(certData || []);
    } finally {
      setLoading(false);
    }
  }

  async function fetchStudentsByClass(classId) {
    try {
      const data = await getStudentsByClass(classId);
      setStudents(data || []);
    } catch {
      setStudents([]);
    }
  }

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleOpenAddModal = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEditing) {
        await updateTransferCertificateById(editingId, form);
      } else {
        if (
          form.classId === "ALL" ||
          !form.student ||
          !form.dateOfIssue ||
          !form.reason ||
          !form.place
        ) {
          toast.error("Please fill all required fields");
          return;
        }
        await createTransferCertificate(form);
      }
      setIsModalOpen(false);
      fetchAllData();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (cert) => {
    const updatedForm = {
      classId: cert.class?._id || cert.classId || "ALL",
      student: cert.student?._id || cert.student || "",
      dateOfIssue: cert.dateOfIssue?.slice(0, 10) || "",
      reason: cert.reason || "",
      place: cert.place || "",
    };

    setForm(updatedForm);
    setIsEditing(true);
    setEditingId(cert._id);
    setIsModalOpen(true);

    if (updatedForm.classId && updatedForm.classId !== "ALL") {
      fetchStudentsByClass(updatedForm.classId);
    }
  };

  const handleDeleteClick = (cert) => {
    setDeletingEntry(cert);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEntry) return;
    try {
      await deleteTransferCertificateById(deletingEntry._id);
      setIsDeleteOpen(false);
      setDeletingEntry(null);
      fetchAllData();
    } catch {
      setIsDeleteOpen(false);
    }
  };

  const handleDownload = async (cert) => {
    try {
      setDownloading(true);
      await generateTransferCertificateById(cert?._id);
    } catch (error) {
      console.log(error);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = async (cert) => {
    try {
      setPrinting(true);
      await printTransferCertificateById(cert?._id);
    } catch (error) {
      console.log(error);
    } finally {
      setPrinting(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminTransferCertificateHeader
          elements={[
            <Button
              key="add-certificate"
              onClick={handleOpenAddModal}
              className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs flex items-center gap-1.5 px-3.5 py-2 shadow-sm"
            >
              <Plus className="h-4 w-4" /> Add Certificate
            </Button>,
          ]}
        />

        {/* Table Card */}
        <DataTable
          title="Transfer Certificates"
          titleIcon={<FileText className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredCertificates?.length || 0} Certificates`}
          headerActions={
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search student or cert no..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>

              <Select value={sessionFilter} onValueChange={setSessionFilter}>
                <SelectTrigger className="w-36 h-9 text-xs bg-white border-gray-200">
                  <SelectValue placeholder="Filter by session" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Sessions</SelectItem>
                  {sessions.map((session) => (
                    <SelectItem key={session.session} value={session.session}>
                      {session.session}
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
                  {index + 1}
                </span>
              ),
            },
            {
              key: "student",
              label: "Student",
              render: (cert) => (
                <span className="font-bold text-sm text-gray-900">
                  {cert.student?.name || cert.student}
                </span>
              ),
            },
            {
              key: "admissionNo",
              label: "Admission No",
              className: "font-mono text-xs font-semibold text-gray-900",
              render: (cert) => cert.student?.admissionNumber || "-",
            },
            {
              key: "session",
              label: "Session",
              className: "text-xs text-gray-700 font-medium",
              render: (cert) => cert.session || "-",
            },
            {
              key: "dateOfIssue",
              label: "Date Of Issue",
              className: "text-xs text-gray-600 font-medium",
              render: (cert) => cert.dateOfIssue?.slice(0, 10) || "-",
            },
            {
              key: "place",
              label: "Place",
              className: "text-xs text-gray-600 font-medium",
              render: (cert) => cert.place || "-",
            },
            {
              key: "reason",
              label: "Reason",
              className: "text-xs text-gray-600 font-medium max-w-xs truncate",
              render: (cert) => cert.reason || "-",
            },
            {
              key: "certificateNumber",
              label: "Certificate No",
              render: (cert) => (
                <code className="font-mono text-xs font-semibold bg-gray-100 px-2 py-0.5 rounded text-gray-800">
                  {cert.certificateNumber || "-"}
                </code>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (cert) => (
                <div className="flex justify-end gap-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(cert)}
                    className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50 p-1.5"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteClick(cert)}
                    className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50 p-1.5"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(cert)}
                    className="h-8 text-xs border-green-200 text-green-600 hover:bg-green-50 p-1.5"
                    disabled={downloading}
                  >
                    {downloading ? (
                      <Loader className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePrint(cert)}
                    className="h-8 text-xs border-purple-200 text-purple-600 hover:bg-purple-50 p-1.5"
                    disabled={printing}
                  >
                    {printing ? (
                      <Loader className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Printer className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
              ),
            },
          ]}
          data={filteredCertificates}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No certificates found. Click 'Add Certificate' to issue a new transfer certificate."
          emptyIcon={<FileText className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* Add / Edit Certificate Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={isEditing ? "Edit Transfer Certificate" : "Issue Transfer Certificate"}
          subtitle="Generate transfer certificate (TC) for leaving students"
          maxWidth="max-w-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Class Selector */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-red-700" />
                  Class *
                </Label>
                <Select
                  value={form.classId}
                  onValueChange={(v) => handleFormChange("classId", v)}
                  disabled={submitting || isEditing}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={isEditing ? form.classId : "ALL"}>
                      Select class
                    </SelectItem>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-muted-foreground">
                        No classes available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* Student Selector */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-red-700" />
                  Student *
                </Label>
                <Select
                  value={form.student}
                  onValueChange={(v) => handleFormChange("student", v)}
                  disabled={submitting || form.classId === "ALL" || isEditing}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue
                      placeholder={
                        form.classId === "ALL"
                          ? "Select class first"
                          : "Select student"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {students.length > 0 ? (
                      students.map((s) => (
                        <SelectItem key={s._id} value={s._id}>
                          {s.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-muted-foreground">
                        No students available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* Date of Issue */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-red-700" />
                  Date of Issue *
                </Label>
                <Input
                  type="date"
                  value={form.dateOfIssue}
                  onChange={(e) =>
                    handleFormChange("dateOfIssue", e.target.value)
                  }
                  disabled={submitting}
                  className="h-10"
                />
              </div>

              {/* Place */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-700" />
                  Place *
                </Label>
                <Input
                  type="text"
                  value={form.place}
                  onChange={(e) => handleFormChange("place", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                  placeholder="Enter place"
                />
              </div>

              {/* Reason */}
              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4 text-red-700" />
                  Reason *
                </Label>
                <Input
                  type="text"
                  value={form.reason}
                  onChange={(e) => handleFormChange("reason", e.target.value)}
                  disabled={submitting}
                  placeholder="Enter reason for leaving"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-red-700 hover:bg-red-800"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    {isEditing ? "Updating..." : "Adding..."}
                  </>
                ) : (
                  <>{isEditing ? "Update Certificate" : "Issue Certificate"}</>
                )}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete this certificate. This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Entry
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
