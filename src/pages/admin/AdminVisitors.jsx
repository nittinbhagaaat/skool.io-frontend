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
  createVisitor,
  updateVisitorById,
  deleteVisitorById,
  getAllVisitors,
} from "@/services/visitor.service";
import { getAllSessions } from "@/services/session.service"; // adjust the path as needed
import LoadingComponent from "@/components/common/LoadingComponent";

const initialFormState = {
  name: "",
  occupation: "",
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

  const fetchVisitors = async () => {
    setLoading(true);
    try {
      const data = await getAllVisitors();
      setVisitors(data || []);
    } catch (error) {
      console.log(error);
      setVisitors([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data || []);
    } catch (error) {
      console.log(error);
      setSessions([]);
    }
  };

  useEffect(() => {
    fetchVisitors();
    fetchSessions();
  }, []);

  const filteredVisitors =
    sessionFilter === "ALL"
      ? visitors
      : visitors.filter((v) => v.session === sessionFilter);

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
      !form.date ||
      !form.inTime ||
      !form.purpose
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (isEditing) {
        const isUpdated = await updateVisitorById(editingId, form);
        if (isUpdated) {
          toast.success("Visitor updated!");
        }
      } else {
        const isAdded = await createVisitor(form);
        if (isAdded) {
          toast.success("Visitor added!");
        }
      }
      fetchVisitors();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      console.log(error);
      // toast handled by service
    }
  };

  const handleEdit = (visitor) => {
    setForm({
      name: visitor.name,
      occupation: visitor.occupation,
      date: visitor.date ? visitor.date.slice(0, 10) : "",
      inTime: visitor.inTime,
      outTime: visitor.outTime,
      purpose: visitor.purpose,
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
    if (!deletingVisitor) return;

    try {
      const result = await deleteVisitorById(deletingVisitor._id);
      if (result) {
        setIsDeleteOpen(false);
        setDeletingVisitor(null);
        fetchVisitors();
      }
    } catch (error) {
      console.error("Error deleting transport:", error);
      toast.error("Failed to delete transport");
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
                  Visitor Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Add and track visitors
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
                  {isEditing ? "Edit Visitor" : "Add Visitor"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Visitor Name *</Label>
                    <Input
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFormChange("name", e.target.value)}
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
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 flex-col sm:flex-row flex-1 hover:bg-red-800 w-full"
                    >
                      {isEditing ? "Update Visitor" : "Add Visitor"}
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
                    Visitor Log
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
                            key={session?._is}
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
                          <TableHead>Occupation</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>In Time</TableHead>
                          <TableHead>Out Time</TableHead>
                          <TableHead>Purpose</TableHead>
                          <TableHead>Session</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredVisitors.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={9}
                              className="text-center text-gray-400"
                            >
                              No visitors found for this session.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredVisitors.map((visitor, idx) => (
                            <TableRow key={visitor._id}>
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell>{visitor.name}</TableCell>
                              <TableCell>{visitor.occupation}</TableCell>
                              <TableCell>
                                {visitor.date ? visitor.date.slice(0, 10) : ""}
                              </TableCell>
                              <TableCell
                                className={`${
                                  visitor.inTime ? "text-black" : "text-red-700"
                                }`}
                              >
                                <code>{visitor.inTime || "NIL"}</code>
                              </TableCell>
                              <TableCell
                                className={`${
                                  visitor.outTime
                                    ? "text-black"
                                    : "text-red-700"
                                }`}
                              >
                                <code>{visitor.outTime || "NIL"}</code>
                              </TableCell>
                              <TableCell>{visitor.purpose}</TableCell>
                              <TableCell>{visitor.session}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(visitor)}
                                  className="border-blue-600 text-blue-600 mr-2"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteClick(visitor)}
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
                This will permanently delete the visitor{" "}
                <span className="font-semibold">"{deletingVisitor?.name}"</span>
                . This action cannot be undone.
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
      </div>
    </div>
  );
}
