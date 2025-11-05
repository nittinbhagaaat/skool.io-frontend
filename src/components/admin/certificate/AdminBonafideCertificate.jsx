/* eslint-disable react-hooks/exhaustive-deps */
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
import {
  Edit,
  Trash2,
  Download,
  Printer,
  ArrowLeft,
  Eye,
  Plus,
  Users,
  Calendar,
  FileText,
  Award,
  Loader,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import {
  getAllBonafideCertificates,
  createBonafideCertificate,
  updateBonafideCertificateById,
  deleteBonafideCertificateById,
  generateBonafideCertificateById,
  printBonafideCertificateById,
} from "@/services/bonafideCertificate.service";

import { getStudentsByClass } from "@/services/student.service";
import { getAllClasses } from "@/services/class.service";
import { getAllSessions } from "@/services/session.service";

const initialFormState = {
  classId: "ALL",
  student: "",
  dateOfIssue: "",
  place: "",
  purpose: "",
};

export default function AdminBonafideCertificate() {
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

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingEntry, setDeletingEntry] = useState(null);

  const [sessionFilter, setSessionFilter] = useState("ALL");

  const navigate = useNavigate();

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    // Filter certificates based on session filter
    if (sessionFilter === "ALL") {
      setFilteredCertificates(certificates);
    } else {
      setFilteredCertificates(
        certificates.filter((cert) => cert.academicYear === sessionFilter)
      );
    }
  }, [sessionFilter, certificates]);

  useEffect(() => {
    if (form.classId && form.classId !== "ALL") {
      fetchStudentsByClass(form.classId);
    } else {
      setStudents([]);
      setForm((prev) => ({ ...prev, student: "" }));
    }
  }, [form.classId]);

  async function fetchAllData() {
    setLoading(true);
    try {
      const [clsData, sessData, certData] = await Promise.all([
        getAllClasses(),
        getAllSessions(),
        getAllBonafideCertificates(),
      ]);
      setClasses(clsData || []);
      setSessions(sessData || []);
      setCertificates(certData || []);
      setFilteredCertificates(certData || []);
      if (sessData && sessData.length > 0 && !form.academicYear) {
        setForm((prev) => ({ ...prev, academicYear: sessData[0].session }));
      }
    } catch (error) {
      toast.error("Failed to load data");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitting(true);
    try {
      if (isEditing) {
        await updateBonafideCertificateById(editingId, form);
        toast.success("Certificate updated!");
      } else {
        if (form.classId === "ALL" || !form.student || !form.dateOfIssue) {
          toast.error("Please fill all required fields");
          return;
        }
        await createBonafideCertificate(form);
        toast.success("Certificate created!");
      }
      fetchAllData();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch {
      toast.error("Error saving certificate");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (cert) => {
    // First set the form with classId to trigger student fetch
    const updatedForm = {
      classId: cert.class?._id || cert.classId || "ALL",
      student: cert.student?._id || cert.student || "",
      dateOfIssue: cert.dateOfIssue?.slice(0, 10) || "",
      place: cert.place || "",
      purpose: cert.purpose || "",
    };

    setForm(updatedForm);
    setIsEditing(true);
    setEditingId(cert._id);

    // Fetch students for the class if classId exists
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
      await deleteBonafideCertificateById(deletingEntry._id);
      toast.success("Certificate deleted!");
      setIsDeleteOpen(false);
      setDeletingEntry(null);
      fetchAllData();
    } catch {
      toast.error("Failed to delete certificate");
      setIsDeleteOpen(false);
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDownload = async (cert) => {
    try {
      setDownloading(true);
      await generateBonafideCertificateById(cert?._id);
    } catch (error) {
      console.log(error);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = async (cert) => {
    try {
      setPrinting(true);
      await printBonafideCertificateById(cert?._id);
    } catch (error) {
      console.log(error);
    } finally {
      setPrinting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-700 mx-auto"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with back and view buttons */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="bg-red-700 rounded-md hover:bg-red-800 text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Bonafide Certificates
                </h1>
                <p className="text-xs text-gray-600">
                  Add and track student bonafide certificates
                </p>
              </div>
            </div>
            <Button
              className="bg-red-700 hover:bg-red-800 text-white max-sm:flex-1"
              onClick={() => navigate("/school/bonafide-certificates/view")}
            >
              <Eye className="w-4 h-4" />
              View Certificates
            </Button>
          </CardContent>
        </Card>

        {/* Form card */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-red-700" />
              {isEditing
                ? "Edit Bonafide Certificate"
                : "Add Bonafide Certificate"}
            </h2>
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
                      <SelectItem value={isEditing ? "Lalalaa" : "ALL"}>
                        Select class
                      </SelectItem>
                      {classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))}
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
                      {students.map((s) => (
                        <SelectItem key={s._id} value={s._id}>
                          {s.name}
                        </SelectItem>
                      ))}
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
                    <FileText className="h-4 w-4 text-red-700" />
                    Place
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

                {/* Purpose */}
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4 text-red-700" />
                    Purpose
                  </Label>
                  <Input
                    type="text"
                    value={form.purpose}
                    onChange={(e) =>
                      handleFormChange("purpose", e.target.value)
                    }
                    disabled={submitting}
                    placeholder="Enter purpose of certificate"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-red-700 hover:bg-red-800 h-11"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      {isEditing ? "Updating..." : "Adding..."}
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      {isEditing ? "Update Entry" : "Add Entry"}
                    </>
                  )}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={submitting}
                    className="h-11 px-6"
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
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Bonafide Certificates
              </h2>
              <Select value={sessionFilter} onValueChange={setSessionFilter}>
                <SelectTrigger className="w-[180px]">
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

            {filteredCertificates?.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">
                  No certificates found.
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Add an entry using the form above.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Admission No</TableHead>
                      <TableHead>Session</TableHead>
                      <TableHead>Date Of Issue</TableHead>
                      <TableHead>Place</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Certificate No</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCertificates?.map((cert, idx) => (
                      <TableRow key={cert._id}>
                        <TableCell>{idx + 1}</TableCell>
                        <TableCell>
                          {cert.student?.name || cert.student}
                        </TableCell>
                        <TableCell>
                          {cert?.student?.admissionNumber || "-"}
                        </TableCell>
                        <TableCell>{cert.session || "-"}</TableCell>
                        <TableCell>
                          {cert.dateOfIssue?.slice(0, 10) || ""}
                        </TableCell>
                        <TableCell>{cert.place || "-"}</TableCell>
                        <TableCell>{cert.purpose || "-"}</TableCell>
                        <TableCell>
                          <code>{cert.certificateNumber || "-"}</code>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(cert)}
                            className="border-blue-600 text-blue-600"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteClick(cert)}
                            className="border-red-600 text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(cert)}
                            className="border-green-600 text-green-600"
                            disabled={downloading}
                          >
                            {downloading ? (
                              <Loader className="h-4 w-4" />
                            ) : (
                              <Download className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePrint(cert)}
                            className="border-purple-600 text-purple-600"
                            disabled={printing}
                          >
                            {printing ? (
                              <Loader className="h-4 w-4" />
                            ) : (
                              <Printer className="h-4 w-4" />
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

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
