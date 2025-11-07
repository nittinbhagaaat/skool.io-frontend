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
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.studentName ||
      !form.forClass ||
      !form.dob ||
      !form.address ||
      !form.session
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (isEditing) {
        await updateEnquiryById(editingId, form);
        toast.success("Enquiry updated!");
      } else {
        await createEnquiry(form);
        toast.success("Enquiry added!");
      }
      fetchEnquiries();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      // toast handled by service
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
      setIsDeleteOpen(false);
      setDeletingEnquiry(null);
      fetchEnquiries();
    } catch (error) {
      toast.error("Failed to delete enquiry");
    }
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
                  Student Enquiries
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Add and track student enquiries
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
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {isEditing ? "Edit Enquiry" : "Add Enquiry"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Student Name *</Label>
                    <Input
                      value={form.studentName}
                      onChange={(e) =>
                        handleFormChange("studentName", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Class For *</Label>
                    <Select
                      value={form.forClass}
                      onValueChange={(v) => handleFormChange("forClass", v)}
                    >
                      <SelectTrigger>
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
                  <div className="space-y-2">
                    <Label>Date of Birth *</Label>
                    <Input
                      type="date"
                      value={form.dob}
                      onChange={(e) => handleFormChange("dob", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select
                      value={form.gender}
                      onValueChange={(v) => handleFormChange("gender", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Select">-</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={form.status}
                      onValueChange={(v) => handleFormChange("status", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Select">-</SelectItem>
                        <SelectItem value="live">Live</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Religion</Label>
                    <Input
                      value={form.religion}
                      onChange={(e) =>
                        handleFormChange("religion", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Input
                      value={form.category}
                      onChange={(e) =>
                        handleFormChange("category", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Guardian Name</Label>
                    <Input
                      value={form.guardianName}
                      onChange={(e) =>
                        handleFormChange("guardianName", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Relation</Label>
                    <Input
                      value={form.relationToGuardian}
                      onChange={(e) =>
                        handleFormChange("relationToGuardian", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input
                      value={form.phone}
                      onChange={(e) =>
                        handleFormChange("phone", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Address *</Label>
                    <Input
                      value={form.address}
                      onChange={(e) =>
                        handleFormChange("address", e.target.value)
                      }
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 flex-col sm:flex-row flex-1 hover:bg-red-800 w-full"
                    >
                      {isEditing ? "Update Enquiry" : "Add Enquiry"}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full flex-1"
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
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Enquiries Log
                  </h2>
                  <div>
                    <Select
                      value={sessionFilter}
                      onValueChange={setSessionFilter}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Sessions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL">All Sessions</SelectItem>
                        {sessions.map((session) => (
                          <SelectItem
                            key={session?._id}
                            value={session?.session}
                          >
                            {session?.session}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  {loading ? (
                    <LoadingComponent />
                  ) : (
                    <Table>
                      <TableHeader className={"bg-gray-200"}>
                        <TableRow>
                          <TableHead>#</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>For Class</TableHead>
                          <TableHead>DOB</TableHead>
                          <TableHead>Gender</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Guardian</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Address</TableHead>
                          <TableHead>Session</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredEnquiries.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={11}
                              className="text-center text-gray-400"
                            >
                              No enquiries found for this session.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredEnquiries.map((e, idx) => (
                            <TableRow key={e._id}>
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell>{e.studentName}</TableCell>
                              <TableCell>
                                {e.forClass?.className || "-"}
                              </TableCell>
                              <TableCell>
                                {e.dob ? e.dob.slice(0, 10) : ""}
                              </TableCell>
                              <TableCell>{e.gender}</TableCell>
                              <TableCell>
                                <span
                                  className={
                                    e.status === "live"
                                      ? "text-green-600 font-medium"
                                      : e.status === "closed"
                                      ? "text-red-600 font-medium"
                                      : ""
                                  }
                                >
                                  {e.status}
                                </span>
                              </TableCell>
                              <TableCell>{e.guardianName}</TableCell>
                              <TableCell>{e.phone}</TableCell>
                              <TableCell>{e.address}</TableCell>
                              <TableCell>{e.session}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(e)}
                                  className="border-blue-600 text-blue-600 mr-2"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteClick(e)}
                                  className="border-red-600 text-red-600"
                                >
                                  <Trash2 className="h-4 w-4" />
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
          </div>
        </div>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the enquiry for{" "}
                <span className="font-semibold">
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
